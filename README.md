# Parakh

*Parakh (परख): to test something's true worth, the way a jeweller tests gold on a touchstone.*

**Practise investing with fake money, and see honestly what works.** A web app for beginner Indian investors, in English and Hindi.

**[Open the live app →](https://parakh-bi78.vercel.app/)** · no sign-up, works on a phone

<img src="docs/img/screen-practice-desktop.png" alt="The time machine on 14 May 2020, mid-crash: holdings on the left (gold up 20.4%, the index fund down 26.2%), your money (₹93,728) against the same money left in the index fund (₹73,804) with a line chart and play controls in the middle, and a market list with the index fund and gold first on the right" width="860">

## What you can do

- **Replay a real market.** Invest virtual money through the 2020 crash, the 2021 rally or a mystery period, with real charges. When the market falls sharply, the game stops and asks what you'll do. At the end, a report card compares you with simply holding a NIFTY 50 index fund.
- **Follow daily stock calls that show their track record.** Each weekday after the close, 20 large stocks get a lean (likely to beat the index over the next 5 days, or not) or "no call". Every call shows how often calls like it were right.
- **Check the record.** Calls are locked before the market opens and can't be edited afterwards. Results are scored in public and the whole ledger downloads as a CSV.

## What I found

I set out to build an ML model that predicts whether a stock will beat the NIFTY 50 over the next week. I wrote the test rules down before testing. Under those rules, a one-line rule ("last week's laggards beat the index next week") matched a LightGBM model built on 15 features. On two years of held-back data, neither was reliably better than a coin flip:

| Unseen 2025–26 data (model `reversal-20261023`) | Calls that were right |
|---|---|
| The one-line rule (ships) | 48.6% |
| LightGBM | 50.7% |
| Coin flip | 50% |

Even at face value, the edge (about 0.2% over 5 days) is smaller than trading costs (about 0.25%). So I stopped competing on accuracy. Parakh shows its record on every call, and the time machine teaches the lesson the data taught me: picking stocks is hard, so measure everything against the index fund.

**Caveat:** the stocks are today's NIFTY 50 members, so companies that dropped out since 2019 are missing from the tests.

## Read more

| If you want… | Read |
|---|---|
| The story in 12 slides | [Case study (PDF)](docs/parakh-case-study.pdf) |
| How the model was tested, with every number | [Model card](docs/model-card.md) |
| Why each choice was made (51 decisions) | [Decision log](docs/decisions.md) |
| Users, goals and scope | [PRD](docs/PRD.md) |
| SQL over ~9,900 backtested calls | [SQL analysis](analysis/track_record_sql.ipynb) |
| Setup, deployment and operations | [Development guide](docs/development.md) |

All docs, with reading times: [docs/](docs/README.md).

## How it works

```mermaid
flowchart LR
    Y[Yahoo Finance<br/>daily prices] --> D[GitHub Actions<br/>daily job + weekly retrain]
    D --> DB[(Neon Postgres<br/>append-only ledger)]
    DB --> API[FastAPI on Render]
    API --> APP[React PWA on Vercel]
```

Python, SQL, PostgreSQL, LightGBM, FastAPI, React and TypeScript. The time machine runs entirely in the browser.

## Disclaimer

A personal, non-commercial portfolio project. Not investment advice, and not registered with SEBI ([D-046](docs/decisions.md)).

## Author

Vanshaj Verma · NSUT '27 · [GitHub](https://github.com/vanshajvr) · [LinkedIn](https://www.linkedin.com/in/vanshajverma60/)
