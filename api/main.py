"""Parakh read-only API.

Run locally: uvicorn api.main:app --reload
"""

import io
import math
import os
from contextlib import asynccontextmanager
from datetime import date, datetime, timedelta
from typing import Literal

import pandas as pd
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import Response, StreamingResponse

from api import screener
from api.repository import Repository
from ledger.db import database_url
from api.schemas import (
    CallStats, DataStatus, LedgerPage, LedgerRow, MarketSnapshot, ModelInfo, NewsItem, NextWeek, NoCallDetail, OpenCall, PricePoint,
    Receipt, RecentSimulatedCall, Scoreboard, ScreenerResponse, ScreenerRow, Signal, SimDemerger, SimMarket, SimStock,
    SimulatedCall, StatusResponse, StockDetail, StockSummary, TodayResponse, TrackRecord,
)
from ledger.scoring import IST, progress
from ml import config
from ml.clean import drop_split_glitches
from ml.features import FEATURE_INFO, model_features
from ml.metrics import calibration_table, call_stats
from ml.signals import LEAN_LABELS

# Weekend plus a holiday: older calls than this mean the daily job has stopped publishing.
STALE_AFTER_DAYS = 4
# Live calibration is meaningless on a handful of outcomes.
MIN_FOR_CALIBRATION = 200
PRICE_HISTORY_DAYS = 365


@asynccontextmanager
async def lifespan(app: FastAPI):
    load_dotenv()
    if not hasattr(app.state, "repo"):
        app.state.repo = Repository(database_url())
        app.state.repo.open()
    yield
    app.state.repo.close()


app = FastAPI(
    title="Parakh API",
    description="Read-only access to the live ledger, the simulated record and the active model.",
    version="0.1.0",
    lifespan=lifespan,
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("ALLOWED_ORIGINS", "http://localhost:5173").split(","),
    allow_methods=["GET"],
)
# The simulator's price history is about 2 MB of JSON; compressed it's a fraction of that.
app.add_middleware(GZipMiddleware, minimum_size=1024)


@app.middleware("http")
async def cache_headers(request: Request, call_next):
    # Data changes once a day, so let browsers and CDNs reuse responses for a few minutes.
    response = await call_next(request)
    if request.method == "GET" and response.status_code == 200:
        response.headers.setdefault("Cache-Control", "public, max-age=300")
    return response


def get_repo(request: Request) -> Repository:
    return request.app.state.repo


# --- Helpers --------------------------------------------------------------------------------

def _clean(obj):
    """Replace NaN with None so responses are valid JSON."""
    if isinstance(obj, float) and math.isnan(obj):
        return None
    if isinstance(obj, dict):
        return {k: _clean(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_clean(v) for v in obj]
    return obj


def resolve_ticker(ticker: str) -> str:
    full = ticker.upper() if ticker.upper().endswith(".NS") else f"{ticker.upper()}.NS"
    if full not in config.MARKET:
        raise HTTPException(404, f"Unknown ticker: {ticker}")
    return full


def stock_summary(ticker: str, call: dict | None = None) -> StockSummary:
    name, sector = config.MARKET[ticker]
    return StockSummary(
        ticker=ticker, symbol=ticker.removesuffix(".NS"), name=name, sector=sector, covered=ticker in config.STOCKS,
        lean=call["lean"] if call else None, confidence=call["confidence"] if call else None,
    )


def wilson_interval(rate: float, n: int, z: float = 1.96) -> tuple[float, float]:
    """95% range for a hit rate observed over n independent results."""
    centre = (rate + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(rate * (1 - rate) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return centre - half, centre + half


def receipt_lookup(repo: Repository):
    """Build each call's receipt from the active model's metrics and per-stock simulated record.

    Every call carries the hit rate of all testing calls, whatever its stored label: calls published
    before decision D-032 may still say "Stronger edge", and that tier did no better.
    """
    model = repo.active_model()
    summary = model["metrics"]["models"][model["kind"]] if model else {}
    # The final test on years kept unseen until the end (D-022), for the same rule.
    holdout = (model["metrics"].get("holdout") or {}).get(model["kind"], {}) if model else {}
    years = lambda period: (int(period[0][:4]), int(period[1][:4])) if period else (None, None)
    tested_from, tested_to = years(summary.get("period"))
    holdout_from, holdout_to = years(holdout.get("period"))
    stocks = {r["ticker"]: r for r in repo.backtest_by_ticker()}

    def receipt(ticker: str, lean: str) -> Receipt:
        band, stock = (summary if lean != "no_call" else {}), stocks.get(ticker, {})
        stock_hit = float(stock["hit_rate"]) if stock.get("hit_rate") is not None else None
        n_independent = int(stock.get("n_weeks") or stock.get("n_calls") or 0)
        low = high = None
        if stock_hit is not None and n_independent:
            low, high = wilson_interval(stock_hit, n_independent)
        return Receipt(
            band_hit_rate=_clean(band.get("hit_rate")),
            band_n_calls=band.get("n_calls", 0),
            tested_from=tested_from if band else None,
            tested_to=tested_to if band else None,
            holdout_hit_rate=_clean(holdout.get("hit_rate")) if band else None,
            holdout_n_calls=holdout.get("n_calls", 0) if band else 0,
            holdout_from=holdout_from if band else None,
            holdout_to=holdout_to if band else None,
            stock_hit_rate=stock_hit,
            stock_n_calls=stock.get("n_calls", 0),
            stock_hit_low=low,
            stock_hit_high=high,
            stock_below_coin_flip=stock_hit is not None and stock_hit < 0.5,
            stock_clearly_below=high is not None and high < 0.5,
        )

    return receipt


RULE_FEATURE = "ret_5d_vs_peers"


def no_call_details(rows: list[dict]) -> dict[str, NoCallDetail]:
    """For the reversal rule, how far each no-call stock was from getting a call that day.

    The rule's only input is last week's return against the other stocks, and calls go to the
    biggest moves on each side, so the smallest move that got a call shows where the line was.
    Other models weigh several factors, so there is no single line to show.
    """
    moves = {}
    for row in rows:
        values = [f["value"] for f in row["factors"] if f["feature"] == RULE_FEATURE]
        if not values:
            return {}
        moves[row["ticker"]] = values[0]
    called = [moves[r["ticker"]] for r in rows if r["lean"] != "no_call"]
    details = {}
    for row in rows:
        if row["lean"] != "no_call":
            continue
        move = moves[row["ticker"]]
        same_side = [m for m in called if (m > 0) == (move > 0)]
        details[row["ticker"]] = NoCallDetail(move=move, calls_from=min(same_side, key=abs) if same_side else None)
    return details


def to_signals(repo: Repository, rows: list[dict]) -> list[Signal]:
    """Published calls with display names, receipts and the closing price they were based on."""
    if not rows:
        return []
    receipt = receipt_lookup(repo)
    closes = repo.closes_on(rows[0]["as_of"])
    no_call = no_call_details(rows)
    signals = []
    for row in rows:
        name, sector = config.MARKET[row["ticker"]]
        close, change = closes.get(row["ticker"], (None, None))
        signals.append(Signal(
            **row, symbol=row["ticker"].removesuffix(".NS"), name=name, sector=sector,
            lean_label=LEAN_LABELS[row["lean"]], receipt=receipt(row["ticker"], row["lean"]),
            close=close, change_1d=change, no_call=no_call.get(row["ticker"]),
        ))
    return signals


def open_calls(repo: Repository) -> list[OpenCall]:
    """Calls still inside their 5 sessions, with how they've done against the index so far."""
    rows = repo.open_calls()
    if not rows:
        return []
    paths = progress(pd.DataFrame(rows), repo.closes_since(min(r["as_of"] for r in rows)))
    calls = []
    for row in rows:
        path = paths.get(row["id"], [])
        last = path[-1] if path else {}
        excess = last.get("excess_return")
        calls.append(OpenCall(
            **row, symbol=row["ticker"].removesuffix(".NS"), name=config.STOCKS[row["ticker"]][0],
            lean_label=LEAN_LABELS[row["lean"]], sessions_done=len(path), horizon=config.HORIZON,
            stock_return=last.get("stock_return"), index_return=last.get("index_return"), excess_return=excess,
            on_track=None if excess is None else (excess > 0) == (row["lean"] == "bullish"),
            path=path,
        ))
    return calls


def recent_closes(repo: Repository, days: int = 45) -> dict[str, pd.Series]:
    """Each ticker's recent closes, oldest first (enough for a 1-month sparkline and weekly moves)."""
    prices = repo.closes_since(datetime.now(IST).date() - timedelta(days=days))
    return {t: g.set_index("date")["close"].sort_index() for t, g in prices.groupby("ticker")}


def _change(closes: pd.Series, sessions: int) -> float | None:
    return float(closes.iloc[-1] / closes.iloc[-1 - sessions] - 1) if len(closes) > sessions else None


def market_snapshot(repo: Repository) -> MarketSnapshot | None:
    """The NIFTY 50 at its latest close, with its 1-day, 5-day and 1-month moves."""
    index = recent_closes(repo).get(config.BENCHMARK)
    if index is None or index.empty:
        return None
    return MarketSnapshot(
        as_of=index.index[-1].date(), index_close=float(index.iloc[-1]),
        index_change_1d=_change(index, 1), index_change_5d=_change(index, config.HORIZON),
        index_change_20d=_change(index, 20),
    )


def recent_simulated(repo: Repository) -> list[RecentSimulatedCall]:
    return [RecentSimulatedCall(**r, symbol=r["ticker"].removesuffix(".NS")) for r in repo.backtest_recent()]


def to_ledger_rows(df: pd.DataFrame) -> list[LedgerRow]:
    records = df.astype(object).where(df.notna(), None).to_dict(orient="records")
    return [LedgerRow(**r, symbol=r["ticker"].removesuffix(".NS")) for r in records]


def scored_stats(rows: pd.DataFrame) -> CallStats | None:
    """Live stats over calls whose outcome is known, using the model card's definitions."""
    scored = rows[rows["beat_index"].notna()]
    if scored.empty:
        return None
    return CallStats(**_clean(call_stats(_as_metric_rows(scored))))


def _as_metric_rows(rows: pd.DataFrame) -> pd.DataFrame:
    return pd.DataFrame({
        "lean": rows["lean"],
        "label": rows["beat_index"].astype(int),
        "excess_return": rows["excess_return"].astype(float),
        "p_up": rows["p_outperform"].astype(float),
        "confidence": rows["confidence"],
    })


def data_status(repo: Repository, latest_as_of: date | None) -> DataStatus:
    runs = repo.recent_runs(limit=1)
    today = datetime.now(IST).date()
    return DataStatus(
        latest_as_of=latest_as_of,
        stale=latest_as_of is None or (today - latest_as_of) > timedelta(days=STALE_AFTER_DAYS),
        last_run_at=runs[0]["started_at"] if runs else None,
        last_run_status=runs[0]["status"] if runs else None,
    )


def simulated_summary(model: dict | None) -> tuple[CallStats | None, list[date] | None]:
    if model is None:
        return None, None
    summary = model["metrics"]["models"][model["kind"]]
    return CallStats(**_clean(summary)), summary["period"]


# --- Routes ---------------------------------------------------------------------------------

@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/today", response_model=TodayResponse)
def today(repo: Repository = Depends(get_repo)):
    """The latest published calls, most confident first, with the scoreboard."""
    calls = sorted(repo.latest_calls(), key=lambda c: -abs(c["p_outperform"] - 0.5))
    as_of = calls[0]["as_of"] if calls else None
    ledger = repo.ledger()
    simulated, period = simulated_summary(repo.active_model())
    return TodayResponse(
        as_of=as_of,
        signals=to_signals(repo, calls),
        open_calls=open_calls(repo),
        market=market_snapshot(repo),
        recent_simulated=recent_simulated(repo),
        scoreboard=Scoreboard(
            live=scored_stats(ledger) if not ledger.empty else None,
            live_since=ledger["as_of"].min() if not ledger.empty else None,
            live_published=len(ledger),
            live_scored=int(ledger["beat_index"].notna().sum()) if not ledger.empty else 0,
            live_days=ledger["as_of"].nunique() if not ledger.empty else 0,
            simulated=simulated,
            simulated_period=period,
        ),
        status=data_status(repo, as_of),
    )


@app.get("/api/stocks", response_model=list[StockSummary])
def stocks(repo: Repository = Depends(get_repo)):
    latest = {c["ticker"]: c for c in repo.latest_calls()}
    closes = recent_closes(repo)
    tested = {r["ticker"]: r for r in repo.backtest_by_ticker()}
    out = []
    for t in config.TICKERS:
        s = stock_summary(t, latest.get(t))
        c = closes.get(t)
        if c is not None and not c.empty:
            s.close, s.change_5d = float(c.iloc[-1]), _change(c, config.HORIZON)
            s.spark = [round(float(v), 2) for v in c.iloc[-22:]]
        r = tested.get(t)
        if r and r.get("hit_rate") is not None:
            s.sim_hit_rate, s.sim_n_calls = float(r["hit_rate"]), int(r["n_calls"])
            s.sim_hit_low, s.sim_hit_high = wilson_interval(s.sim_hit_rate, int(r.get("n_weeks") or r["n_calls"]))
        out.append(s)
    return out


_next_week_cache: dict[date, NextWeek | None] = {}


def next_week(repo: Repository, as_of: date) -> NextWeek | None:
    """Computed from the full history once per trading day per process; it only changes after a close."""
    if as_of not in _next_week_cache:
        prices = repo.market_prices(date(2000, 1, 1), config.TICKERS + [config.BENCHMARK])
        result = screener.what_happened_next(prices)
        _next_week_cache.clear()
        _next_week_cache[as_of] = NextWeek(**result) if result else None
    return _next_week_cache[as_of]


@app.get("/api/screener", response_model=ScreenerResponse)
def screener_view(repo: Repository = Depends(get_repo)):
    """Every NIFTY 50 member's moves at the latest index close: the movers lists and the screener."""
    prices = repo.market_prices(datetime.now(IST).date() - timedelta(days=PRICE_HISTORY_DAYS + 30))
    index = prices[prices["ticker"] == config.BENCHMARK]
    if index.empty:
        return ScreenerResponse(as_of=None, stocks=[], next_week=None)
    # Align on the index's latest close: Yahoo sometimes has the stocks' closes first (D-026).
    as_of = index["date"].max()
    latest = {c["ticker"]: c for c in repo.latest_calls()}
    tested = {r["ticker"]: r for r in repo.backtest_by_ticker()}
    rows = []
    for r in screener.stock_rows(prices, as_of):
        base = stock_summary(r["ticker"], latest.get(r["ticker"])).model_dump()
        closes = prices[(prices["ticker"] == r["ticker"]) & (prices["date"] <= as_of)]["close"]
        base.update(close=r["close"], change_5d=r["change_5d"], spark=[round(float(v), 2) for v in closes.iloc[-22:]])
        t = tested.get(r["ticker"])
        if t and t.get("hit_rate") is not None:
            base.update(sim_hit_rate=float(t["hit_rate"]), sim_n_calls=int(t["n_calls"]))
            base["sim_hit_low"], base["sim_hit_high"] = wilson_interval(base["sim_hit_rate"], int(t.get("n_weeks") or t["n_calls"]))
        rows.append(ScreenerRow(**{**base, **{k: v for k, v in r.items() if k not in ("ticker", "close", "change_5d")}}))
    return ScreenerResponse(as_of=as_of.date(), stocks=rows, next_week=next_week(repo, as_of.date()))


@app.get("/api/stocks/{ticker}", response_model=StockDetail)
def stock(ticker: str, repo: Repository = Depends(get_repo)):
    """Everything the stock page needs: chart, latest call, and both records for this stock."""
    ticker = resolve_ticker(ticker)
    latest = next((c for c in repo.latest_calls() if c["ticker"] == ticker), None)
    since = datetime.now(IST).date() - timedelta(days=PRICE_HISTORY_DAYS)
    live = repo.ledger(ticker=ticker)
    backtest = repo.backtest(ticker)
    recent_backtest = backtest[backtest["date"] >= since]

    def stats(rows: pd.DataFrame) -> CallStats | None:
        return CallStats(**_clean(call_stats(_as_metric_rows(rows)))) if not rows.empty else None

    return StockDetail(
        stock=stock_summary(ticker, latest),
        latest=to_signals(repo, [latest])[0] if latest else None,
        prices=[
            PricePoint(**{k: round(v, 2) if k in ("open", "high", "low", "close") else v for k, v in p.items()})
            for p in repo.prices(ticker, since)
        ],
        live_calls=to_ledger_rows(live),
        live_stats=scored_stats(live) if not live.empty else None,
        simulated_calls=[
            SimulatedCall(**r) for r in recent_backtest[recent_backtest["lean"] != "no_call"].to_dict("records")
        ],
        simulated_stats=stats(backtest),
        simulated_past_year_stats=stats(recent_backtest),
    )


@app.get("/api/track-record", response_model=TrackRecord)
def track_record(repo: Repository = Depends(get_repo)):
    """The live record (real, timestamped calls) next to the simulated one, never mixed."""
    ledger = repo.ledger()
    scored = ledger[ledger["beat_index"].notna()] if not ledger.empty else ledger
    model = repo.active_model()

    by_confidence, calibration = {}, None
    if not scored.empty:
        rows = _as_metric_rows(scored)
        calls = rows[rows["lean"] != "no_call"]
        by_confidence = {band: CallStats(**_clean(call_stats(g))) for band, g in calls.groupby("confidence")}
        if len(rows) >= MIN_FOR_CALIBRATION:
            calibration = _clean(calibration_table(rows).to_dict(orient="records"))

    return TrackRecord(
        live=scored_stats(ledger) if not ledger.empty else None,
        live_by_confidence=by_confidence,
        live_calibration=calibration,
        live_since=ledger["as_of"].min() if not ledger.empty else None,
        live_published=len(ledger),
        live_scored=len(scored),
        live_days=ledger["as_of"].nunique() if not ledger.empty else 0,
        n_pending=int(len(ledger) - len(scored)),
        simulated=_clean(model["metrics"]) if model else None,
    )


@app.get("/api/ledger", response_model=LedgerPage)
def ledger(
    ticker: str | None = None,
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    repo: Repository = Depends(get_repo),
):
    """The full public ledger, newest first."""
    ticker = resolve_ticker(ticker) if ticker else None
    rows = repo.ledger(ticker=ticker, limit=limit, offset=offset)
    return LedgerPage(total=repo.ledger_count(ticker), limit=limit, offset=offset, rows=to_ledger_rows(rows))


@app.get("/api/ledger.csv")
def ledger_csv(repo: Repository = Depends(get_repo)):
    """Download every published call and its outcome, so anyone can check the numbers."""
    buffer = io.StringIO()
    repo.ledger().to_csv(buffer, index=False)
    buffer.seek(0)
    return StreamingResponse(
        buffer, media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=parakh-ledger.csv"},
    )


INDEX_SYMBOL = "NIFTY50"


@app.get("/api/history/{symbol}", response_model=list[PricePoint])
def history(symbol: str, repo: Repository = Depends(get_repo)):
    """Every stored daily candle for a stock, or for the index as NIFTY50, oldest first."""
    ticker = config.BENCHMARK if symbol.upper() == INDEX_SYMBOL else resolve_ticker(symbol)
    return [
        PricePoint(**{k: round(v, 2) if k in ("open", "high", "low", "close") else v for k, v in p.items()})
        for p in repo.prices(ticker, date(2000, 1, 1))
    ]


@app.get("/api/news", response_model=list[NewsItem])
def news(
    lang: Literal["en", "hi"] = "en",
    symbol: str | None = None,
    limit: int = Query(100, ge=1, le=200),
    repo: Repository = Depends(get_repo),
):
    """Headlines from the past 3 days, newest first: for one stock, or across the NIFTY 50."""
    ticker = resolve_ticker(symbol) if symbol else None
    return [
        NewsItem(**{k: v for k, v in r.items() if k != "ticker"}, symbol=r["ticker"].removesuffix(".NS"), name=config.MARKET[r["ticker"]][0])
        for r in repo.news(lang, ticker, limit) if r["ticker"] in config.MARKET
    ]


# The two funds aren't NIFTY 50 members, so they get their own names and sectors here.
INDEX_FUND_INFO = ("Nippon India ETF Nifty 50 BeES", "Index fund")
GOLD_FUND_INFO = ("Nippon India ETF Gold BeES", "Gold")


def sim_market(prices: pd.DataFrame) -> SimMarket:
    """Prices on a clean trading calendar: a day counts only if most stocks traded on it.

    That drops placeholder rows the feed adds on market holidays (zero volume, flat prices) and
    keeps real sessions where the index row happens to be missing (see analysis/, section 6).
    Days where the feed shows a price on the wrong side of a split are left without a price (D-049).
    """
    prices = drop_split_glitches(prices)
    members = prices[prices["ticker"].isin(config.MARKET_TICKERS)]
    traded = members[members["volume"].fillna(0) > 0].groupby("date")["ticker"].nunique()
    dates = sorted(traded[traded >= len(config.MARKET_TICKERS) / 2].index)
    wide = {
        col: prices[prices["date"].isin(dates)].pivot(index="date", columns="ticker", values=col).reindex(dates)
        for col in ("open", "close")
    }

    def series(ticker: str, col: str) -> list[float | None]:
        if ticker not in wide[col]:
            return [None] * len(dates)
        return [None if pd.isna(v) else round(float(v), 2) for v in wide[col][ticker]]

    funds = [(config.INDEX_FUND, INDEX_FUND_INFO), (config.GOLD_FUND, GOLD_FUND_INFO)]
    children = [(d.child, (d.child_name, d.child_sector)) for d in config.DEMERGERS if d.child not in config.MARKET]
    stocks = [
        SimStock(symbol=t.removesuffix(".NS"), name=name, sector=sector, covered=t in config.STOCKS,
                 open=series(t, "open"), close=series(t, "close"))
        for t, (name, sector) in [*config.MARKET.items(), *funds, *children]
    ]
    demergers = sim_demergers(dates, {s.symbol: s for s in stocks})
    return SimMarket(dates=dates, index_fund=config.INDEX_FUND.removesuffix(".NS"), gold_fund=config.GOLD_FUND.removesuffix(".NS"),
                     index=series(config.BENCHMARK, "close"), stocks=stocks, demergers=demergers)


def sim_demergers(dates: list, stocks: dict[str, SimStock]) -> list[SimDemerger]:
    """The demergers inside these dates (D-050), and a value for each new company until it lists.

    Between the record date and the listing, the child's shares exist but can't be traded: they get
    a close (the value the exchange's price discovery gave them) and no open, so a game can value
    them but not buy or sell them.
    """
    out = []
    for d in config.DEMERGERS:
        record = pd.Timestamp(d.record_date)
        day = next((i for i, x in enumerate(dates) if pd.Timestamp(x) >= record), None)
        parent, child = stocks.get(d.parent.removesuffix(".NS")), stocks.get(d.child.removesuffix(".NS"))
        if day is None or day == 0 or parent is None or child is None or parent.close[day - 1] is None:
            continue
        if all(v is None for v in child.open):  # its prices haven't been downloaded yet
            continue
        value = round(parent.close[day - 1] * d.child_share / d.ratio, 2)
        for i in range(day, len(dates)):
            if child.open[i] is not None:
                break
            child.close[i] = value
        out.append(SimDemerger(date=dates[day], parent=parent.symbol, child=child.symbol, ratio=d.ratio, cost_share=d.child_share))
    return out


# Building SimMarket takes a few seconds, so it's kept until the prices change (new rows or a new day).
_sim_cache: dict[tuple, SimMarket] = {}


@app.get("/api/sim/prices", response_model=SimMarket)
def sim_prices(response: Response, repo: Repository = Depends(get_repo)):
    """Every NIFTY 50 stock, the index fund and the gold ETF: open and close per trading day since 2016."""
    response.headers["Cache-Control"] = "public, max-age=3600"
    prices = repo.sim_prices()
    key = (len(prices), str(prices["date"].max()) if len(prices) else "")
    if key not in _sim_cache:
        _sim_cache.clear()
        _sim_cache[key] = sim_market(prices)
    return _sim_cache[key]


@app.get("/api/model", response_model=ModelInfo)
def model(repo: Repository = Depends(get_repo)):
    """The active model and its evaluation: the data behind the model card."""
    m = repo.active_model()
    if m is None:
        raise HTTPException(503, "No active model yet")
    return ModelInfo(
        version=m["version"], kind=m["kind"], trained_through=m["trained_through"],
        created_at=m["created_at"], horizon_days=config.HORIZON, benchmark=config.BENCHMARK,
        universe=[stock_summary(t) for t in config.TICKERS],
        features={f: FEATURE_INFO[f] for f in model_features(m["kind"])},
        metrics=_clean(m["metrics"]),
    )


@app.get("/api/status", response_model=StatusResponse)
def status(repo: Repository = Depends(get_repo)):
    """Data freshness, for the "data delayed" state, plus recent job runs."""
    latest = repo.latest_calls()
    return StatusResponse(
        status=data_status(repo, latest[0]["as_of"] if latest else None),
        recent_runs=repo.recent_runs(),
    )
