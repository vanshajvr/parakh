import pandas as pd

from ml.clean import drop_split_glitches


def _prices(ticker, closes):
    return pd.DataFrame({"ticker": ticker, "date": pd.date_range("2019-12-16", periods=len(closes), freq="B"),
                         "open": closes, "close": closes})


def test_unadjusted_split_days_are_dropped():
    # NIFTYBEES on Yahoo: 19 and 20 Dec 2019 show the pre-split price divided by ten, then it snaps back.
    df = _prices("NIFTYBEES.NS", [127.5, 128.6, 129.3, 13.0, 13.0, 129.9, 129.4])
    kept = drop_split_glitches(df)
    assert kept["close"].tolist() == [127.5, 128.6, 129.3, 129.9, 129.4]


def test_a_move_that_stays_is_kept():
    # Tata Motors on the 2025 demerger: the price fell about 40% and stayed there.
    df = _prices("TMPV.NS", [673.0, 655.0, 392.0, 395.0, 401.0, 398.0, 400.0, 405.0])
    assert len(drop_split_glitches(df)) == len(df)


def test_ordinary_volatility_and_other_tickers_are_untouched():
    df = pd.concat([_prices("A.NS", [100.0, 88.0, 97.0, 104.0]), _prices("B.NS", [50.0, 51.0, 49.0, 52.0])], ignore_index=True)
    assert len(drop_split_glitches(df)) == len(df)
