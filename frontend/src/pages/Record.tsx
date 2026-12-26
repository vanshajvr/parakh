import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { apiUrl, useLedger, useStocks, useToday, useTrackRecord, type LedgerRow, type TrackRecord } from '../api/client'
import { Disclosure } from '../components/Disclosure'
import { Check, Cross, Download } from '../components/Icons'
import { LeanPill } from '../components/LeanPill'
import { RecentTesting } from '../components/Market'
import { CalibrationChart, DotStrip, YearBars } from '../components/RecordCharts'
import { CountUp } from '../components/CountUp'
import { HitMeter, HitScale } from '../components/Viz'
import { Card, Loading, LoadError } from '../components/States'
import { count, pct, shortDate, signedPct } from '../lib/format'
import { chosenSummary, confidenceVerdict, edgeSpread, ROUND_TRIP_COST, worstYear, yearsBelowCoinFlip, type SimulatedMetrics } from '../lib/metrics'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Record() {
  const { data, isPending, isError, refetch } = useTrackRecord()
  if (isPending) return <Loading what="the track record" />
  if (isError) return <LoadError what="the track record" onRetry={() => refetch()} />
  return <RecordView data={data} />
}

export function RecordView({ data }: { data: TrackRecord }) {
  useDocumentTitle('Track record')
  const sim = data.simulated as SimulatedMetrics | null
  const recent = useToday().data?.recent_simulated ?? []
  return (
    <div className="stagger flex flex-col gap-4 lg:gap-6">
      <section className="flex max-w-2xl flex-col gap-1.5 px-1">
        <h1 className="m-0 font-serif text-[30px] leading-tight font-semibold tracking-[-0.015em] lg:text-[40px]">Track record</h1>
        <p className="m-0 text-sm leading-relaxed text-muted lg:text-base">Real calls and past testing, never mixed.</p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-6">
        <LiveCard data={data} />
        {sim && <TestingCard sim={sim} />}
      </div>

      {sim && <SimulatedDetails sim={sim} />}
      <RecentTesting calls={recent} />
      <Ledger />
    </div>
  )
}

function Badge({ live, children }: { live: boolean; children: ReactNode }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${live ? 'bg-brand text-on-brand' : 'border border-dashed border-muted text-ink-2'}`}>
      {children}
    </span>
  )
}

function Tile({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-xl bg-page p-2.5 lg:p-3">
      <span className="text-xl font-semibold lg:text-2xl">{value}</span>
      <span className="text-xs text-muted">{label}</span>
    </div>
  )
}

function LiveCard({ data }: { data: TrackRecord }) {
  const { live, live_published, live_scored, live_days } = data
  return (
    <Card className="flex flex-col gap-3 p-4 lg:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="m-0 text-base font-semibold lg:text-lg">Live record</h2>
        <Badge live>{live_days > 0 ? `Real calls · Day ${live_days}` : 'Real calls'}</Badge>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Tile value={count(live_published)} label="published" />
        <Tile value={count(live_scored)} label="scored" />
        <Tile value={live && live.n_calls > 0 ? pct(live.hit_rate) : '—'} label="right so far" />
      </div>
      {live && live.n_calls > 0 && (
        <div className="flex flex-col gap-1.5">
          <HitMeter label="Live calls, with the likely range" value={live.hit_rate} detail={`${count(live.n_calls)} calls`} {...likely(live.hit_rate, live.n_calls)} />
          <HitScale coinFlip="Coin flip 50%" />
        </div>
      )}
      <Disclosure buttonClassName="min-h-11" summary={<span className="text-sm font-medium text-link">How the live record works</span>}>
        <div className="flex flex-col gap-3 pt-1">
      <p className="m-0 text-sm leading-relaxed text-ink-2">
        {live_scored === 0
          ? 'The first results arrive 5 trading days after the first calls. '
          : `Scored calls only: ${count(data.n_pending)} more are waiting for their 5 days to pass. `}
        Every call is timestamped before the market opens, and the database blocks any edit or deletion. Loosening that would mean changing its rules in the public code.
      </p>
      {live && live.n_calls > 0 && Object.keys(data.live_by_confidence).length > 0 && (
        <p className="m-0 text-sm text-ink-2">
          {Object.entries(data.live_by_confidence).map(([band, s]) => `${band}: ${pct(s.hit_rate)} (${count(s.n_calls)})`).join(' · ')}
        </p>
      )}
      <a href={apiUrl('/api/ledger.csv')} className="inline-flex items-center gap-1.5 self-start text-sm font-medium no-underline">
        <Download size={15} /> Download every call (CSV)
      </a>
        </div>
      </Disclosure>
    </Card>
  )
}

function TestingCard({ sim }: { sim: SimulatedMetrics }) {
  const s = chosenSummary(sim)
  const bands = Object.entries(s.by_confidence).sort(([a]) => (a === 'Stronger edge' ? -1 : 1))
  return (
    <Card className="flex flex-col gap-3 p-4 lg:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="m-0 text-base font-semibold lg:text-lg">In testing</h2>
        <Badge live={false}>Simulated · {s.period[0].slice(0, 4)}–{s.period[1].slice(0, 4)}</Badge>
      </div>
      <div className="flex items-baseline gap-2.5">
        <span className="font-serif text-[44px] leading-none font-semibold tracking-[-0.02em] lg:text-[52px]"><CountUp value={pct(s.hit_rate)} /></span>
        <span className="text-sm text-ink-2">of {count(s.n_calls)} calls were right</span>
      </div>
      <DotStrip hitRate={s.hit_rate ?? 0.5} baseRate={s.base_rate_beat_index} />
      <Disclosure buttonClassName="min-h-11"
        summary={<span className="text-sm font-medium text-link">Caveats</span>}>
        <div className="flex flex-col gap-3 pt-1">
          <p className="m-0 text-[13px] leading-relaxed text-muted">
            Neighbouring calls on a stock share most of their 5 days, so there are fewer independent results than calls. The 20 stocks
            are today's NIFTY 50 members, so companies that left the index since aren't in the test.
          </p>
          {bands.length > 1 && <div className="flex flex-col gap-2 border-t border-line pt-3">
            <span className="text-[13px] font-semibold">Do more confident calls do better?</span>
            {bands.map(([band, b]) => (
              <div key={band} className="flex justify-between text-sm">
                <span>{band}</span>
                <span><strong className="font-semibold">{pct(b.hit_rate)}</strong> <span className="text-muted">· {count(b.n_calls)} calls</span></span>
              </div>
            ))}
            <span className="text-[13px] text-muted">{confidenceVerdict(s.by_confidence)}</span>
          </div>}
        </div>
      </Disclosure>
    </Card>
  )
}

function SimulatedDetails({ sim }: { sim: SimulatedMetrics }) {
  const s = chosenSummary(sim)
  const worst = worstYear(sim.yearly)
  const below = yearsBelowCoinFlip(sim.yearly)
  const spread = edgeSpread(s)
  const worthIt = spread != null && spread > ROUND_TRIP_COST
  // Charts lead; a one-line caption says what to see in each (D-051).
  const section = (title: string, caption: string, chart: ReactNode) => (
    <Card className="flex min-w-0 flex-col gap-3 p-4 lg:p-5">
      <h2 className="m-0 text-base font-semibold">{title}</h2>
      {chart}
      <p className="m-0 text-[13px] leading-relaxed text-muted">{caption}</p>
    </Card>
  )

  return (
    <div className="grid gap-4 lg:grid-cols-3 lg:items-start lg:gap-6">
      {section('Year by year',
        worst ? `${below} of ${sim.yearly.length} years were below a coin flip. Worst: ${worst.year}, at ${pct(worst.hit_rate)}.` : 'Hit rate per year, against 50%.',
        <YearBars rows={sim.yearly} />)}
      {section('When we say 52%, is it 52%?',
        `Dots near the dashed line mean the chances can be taken at face value. Off by ${(s.ece * 100).toFixed(1)} points on average.`,
        <CalibrationChart rows={sim.calibration} />)}
      {section('Is the edge worth trading on?',
        worthIt ? 'Only just: the gap is slightly larger than typical trading costs.' : "No: the gap is smaller than typical trading costs. Use Parakh to question a tip, not as a reason to trade.",
        <EdgeVsCost bullish={s.avg_excess_after_bullish} bearish={s.avg_excess_after_bearish} spread={spread} />)}
    </div>
  )
}

/** The gap between bullish and bearish calls next to what a round trip costs, as bars on one scale. */
function EdgeVsCost({ bullish, bearish, spread }: { bullish: number | null; bearish: number | null; spread: number | null }) {
  const rows = [
    { label: 'After bullish calls', value: bullish, note: 'vs the index, 5 days' },
    { label: 'After bearish calls', value: bearish, note: 'vs the index, 5 days' },
    { label: 'Gap between them', value: spread, note: 'the edge', strong: true },
    { label: 'Trading costs', value: ROUND_TRIP_COST, note: 'buy and sell', cost: true },
  ]
  const max = Math.max(ROUND_TRIP_COST, ...rows.map((r) => Math.abs(r.value ?? 0)))
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {rows.map((r) => (
        <li key={r.label} className="flex flex-col gap-1">
          <span className="flex items-baseline justify-between gap-2 text-[13px]">
            <span className={r.strong || r.cost ? 'font-semibold text-ink' : 'text-ink-2'}>{r.label}</span>
            <span className="tabular-nums"><strong className="font-semibold text-ink">{signedPct(r.value)}</strong> <span className="text-xs text-muted">{r.note}</span></span>
          </span>
          <span className="block h-2 rounded-full bg-chip" aria-hidden="true">
            <span className={`grow-x block h-full rounded-full ${r.cost ? 'bg-ink' : r.strong ? 'bg-ink-2' : 'bg-line-2'}`}
              style={{ width: `${(Math.abs(r.value ?? 0) / max) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  )
}

/** The range a hit rate over n calls probably sits in (normal approximation, 95%). */
function likely(rate: number | null, n: number) {
  if (rate == null || n === 0) return {}
  const half = 1.96 * Math.sqrt((rate * (1 - rate)) / n)
  return { low: rate - half, high: rate + half }
}

const PAGE = 25

/** Right, wrong or still running, as an icon with its word. */
function ResultChip({ row }: { row: LedgerRow }) {
  const text = result(row)
  if (text === 'Right') return <span className="inline-flex items-center gap-1 font-semibold text-ink"><Check size={15} strokeWidth={2.6} />Right</span>
  if (text === 'Wrong') return <span className="inline-flex items-center gap-1 font-medium text-muted"><Cross size={14} strokeWidth={2.4} />Wrong</span>
  if (text === 'Pending') return <span className="rounded-full border border-dashed border-line-2 px-2 py-0.5 text-xs font-medium text-ink-2">Pending</span>
  return <span className="text-muted">{text}</span>
}

function result(r: LedgerRow): string {
  if (r.lean === 'no_call') return r.beat_index == null ? '—' : 'No call'
  if (r.hit == null) return 'Pending'
  return r.hit ? 'Right' : 'Wrong'
}

function Ledger() {
  const [params, setParams] = useSearchParams()
  const ticker = params.get('ticker') ?? ''
  const [offset, setOffset] = useState(0)
  const stocks = useStocks()
  const { data, isPending, isError, refetch } = useLedger({ ticker: ticker || undefined, limit: PAGE, offset })
  const { hash } = useLocation()

  useEffect(() => {
    if (hash === '#ledger' && data) document.getElementById('ledger')?.scrollIntoView({ block: 'start' })
  }, [hash, data])

  return (
    <Card className="flex flex-col gap-3.5 p-4 lg:p-5">
      <div id="ledger" className="flex scroll-mt-20 flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2 className="m-0 text-base font-semibold lg:text-lg">The public ledger</h2>
          <span className="text-[13px] text-muted">Every live call and how it turned out, newest first.</span>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <label className="flex flex-col gap-1 text-[13px] font-medium text-ink-2">
            Stock
            <select
              value={ticker}
              onChange={(e) => { setOffset(0); setParams(e.target.value ? { ticker: e.target.value } : {}) }}
              className="h-10 rounded-lg border border-line-2 bg-surface px-2.5 text-sm text-ink"
            >
              <option value="">All stocks</option>
              {stocks.data?.map((s) => <option key={s.symbol} value={s.symbol}>{s.symbol}</option>)}
            </select>
          </label>
          <a href={apiUrl('/api/ledger.csv')} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-2 px-3.5 text-sm font-medium text-ink no-underline">
            <Download size={15} /> CSV
          </a>
        </div>
      </div>

      {isPending && <Loading what="the ledger" inline />}
      {isError && <LoadError what="the ledger" onRetry={() => refetch()} />}
      {data && data.total === 0 && (
        <p className="m-0 text-sm text-ink-2">No live calls {ticker ? `on ${ticker} ` : ''}have been published yet.</p>
      )}
      {data && data.total > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <caption className="sr-only">Published calls{ticker ? ` on ${ticker}` : ''}</caption>
              <thead>
                <tr className="text-left text-xs tracking-wide text-muted uppercase">
                  {['Close of', 'Stock', 'Lean', 'Edge', 'Chance', 'vs index', 'Result'].map((h) => (
                    <th key={h} scope="col" className="border-b border-line px-2.5 py-2 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.rows.map((r) => (
                  <tr key={r.id} className="hover:bg-page">
                    <td className="border-b border-chip px-2.5 py-2.5 whitespace-nowrap text-ink-2">{shortDate(r.as_of)}</td>
                    <td className="border-b border-chip px-2.5 py-2.5 font-semibold">
                      <Link to={`/stocks/${r.symbol}`} className="text-ink no-underline">{r.symbol}</Link>
                    </td>
                    <td className="border-b border-chip px-2.5 py-2">{r.lean === 'no_call' ? <span className="text-muted">No call</span> : <LeanPill lean={r.lean} />}</td>
                    <td className="border-b border-chip px-2.5 py-2.5 text-ink-2">{r.lean === 'no_call' ? '—' : r.confidence.replace(' edge', '')}</td>
                    <td className="border-b border-chip px-2.5 py-2.5 whitespace-nowrap text-ink-2">
                      {r.lean === 'no_call' ? '—' : r.lean === 'bearish' ? `${pct(1 - r.p_outperform)} lags` : `${pct(r.p_outperform)} beats`}
                    </td>
                    <td className="border-b border-chip px-2.5 py-2.5 text-ink-2">{signedPct(r.excess_return)}</td>
                    <td className="border-b border-chip px-2.5 py-2"><ResultChip row={r} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-3 text-[13px] text-muted">
            <span>
              {offset + 1}–{Math.min(offset + PAGE, data.total)} of {count(data.total)} · "No call" rows included ·{' '}
              <span title="Calls before 24 Oct 2026 were split into Slight and Stronger, a split dropped because Stronger did worse (D-032).">Edge as published</span>
            </span>
            <span className="flex gap-2">
              <button type="button" disabled={offset === 0} onClick={() => setOffset(offset - PAGE)}
                className="h-9 cursor-pointer rounded-lg border border-line-2 px-3 text-ink disabled:cursor-default disabled:opacity-40">Newer</button>
              <button type="button" disabled={offset + PAGE >= data.total} onClick={() => setOffset(offset + PAGE)}
                className="h-9 cursor-pointer rounded-lg border border-line-2 px-3 text-ink disabled:cursor-default disabled:opacity-40">Older</button>
            </span>
          </div>
        </>
      )}
    </Card>
  )
}
