"""Price cleaning that the API needs too, so it uses pandas only (no yfinance)."""

import pandas as pd

# A day's price this far from the last good one, that comes back within a few days, is a feed
# error rather than a market move: no NIFTY 50 stock or ETF has halved or doubled in a day and
# snapped back. A move that stays (a demerger, say) is kept.
GLITCH_BAND = (0.5, 2.0)
GLITCH_MAX_DAYS = 5


def drop_split_glitches(df: pd.DataFrame) -> pd.DataFrame:
    """Drop days where Yahoo shows a price on the wrong side of a split, then snaps back.

    NIFTYBEES (1:10) and GOLDBEES (1:100) both split in December 2019, and Yahoo left 19 and 20 Dec
    unadjusted: about a tenth and a hundredth of the days around them (decision D-049). The days
    are dropped, so a game treats them like any day without a price.
    """
    low, high = GLITCH_BAND
    bad = []
    for _, g in df.sort_values("date").groupby("ticker", sort=False):
        idx = g.index.tolist()
        close, open_ = g["close"].astype(float).tolist(), g["open"].astype(float).tolist()
        ok = lambda i, ref: all(pd.isna(v) or low <= v / ref <= high for v in (close[i], open_[i]))
        ref, i = None, 0
        while i < len(idx):
            if ref is None or pd.isna(close[i]) or ok(i, ref):
                ref = close[i] if not pd.isna(close[i]) else ref
                i += 1
                continue
            back = next((j for j in range(i + 1, min(i + 1 + GLITCH_MAX_DAYS, len(idx))) if ok(j, ref)), None)
            if back is None:  # the new level stays: a real move
                ref = close[i]
                i += 1
            else:
                bad += idx[i:back]
                i = back
    return df.drop(index=bad)
