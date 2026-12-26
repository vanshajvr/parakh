# Decision Log

Every product, model and engineering choice in Parakh, with why it was made and what else was considered. There are 51. D-027 is reserved for parked research that hasn't been decided yet.

## Start here

If you read only five, read these: they explain why Parakh is what it is.

1. [D-001](#d-001--positioning-signals-with-receipts-not-accurate-predictions) Positioning: "signals with receipts", not "accurate predictions"
2. [D-008](#d-008--target-beats-the-nifty-50-over-5-days-not-price-goes-up) Target: "beats the NIFTY 50 over 5 days", not "price goes up"
3. [D-022](#d-022--modelling-pass-evaluation-rules-fixed-before-any-experiment) Modelling pass: evaluation rules fixed before any experiment
4. [D-024](#d-024--publish-the-reversal-rule-show-per-stock-ranges) Publish the reversal rule; show per-stock ranges
5. [D-033](#d-033--from-signals-to-practice) From signals to practice

## By topic

<details><summary><b>Product direction and users</b> (9)</summary>

- [D-046](#d-046--what-parakh-is-for-data-terms-and-regulation) What Parakh is, for data terms and regulation
- [D-033](#d-033--from-signals-to-practice) From signals to practice
- [D-017](#d-017--name-parakh) Name: Parakh
- [D-008](#d-008--target-beats-the-nifty-50-over-5-days-not-price-goes-up) Target: "beats the NIFTY 50 over 5 days", not "price goes up"
- [D-004](#d-004--wording-lean-not-buysell) Wording: "lean", not "Buy/Sell"
- [D-003](#d-003--5-trading-day-horizon-1520-stocks) 5-trading-day horizon, 15–20 stocks
- [D-002](#d-002--primary-user-is-a-beginner-retail-investor) Primary user is a beginner retail investor
- [D-001](#d-001--positioning-signals-with-receipts-not-accurate-predictions) Positioning: "signals with receipts", not "accurate predictions"
- [D-000](#d-000--rebuild-from-the-original-notebook) Rebuild from the original notebook

</details>

<details><summary><b>The model and how it was tested</b> (12)</summary>

- [D-032](#d-032--one-label-for-every-call) One label for every call
- [D-024](#d-024--publish-the-reversal-rule-show-per-stock-ranges) Publish the reversal rule; show per-stock ranges
- [D-023](#d-023--calibrate-on-out-of-fold-scores-abstain-rather-than-invert) Calibrate on out-of-fold scores; abstain rather than invert
- [D-022](#d-022--modelling-pass-evaluation-rules-fixed-before-any-experiment) Modelling pass: evaluation rules fixed before any experiment
- [D-019](#d-019--warn-about-stocks-the-model-handles-badly-dont-hide-them-yet) Warn about stocks the model handles badly; don't hide them (yet)
- [D-013](#d-013--reasons-say-biggest-factors-not-because) Reasons say "Biggest factors", not "because"
- [D-012](#d-012--model-selection-by-brier-score-simpler-model-wins-ties) Model selection by Brier score, simpler model wins ties
- [D-011](#d-011--probabilities-centred-within-each-day-base-model-refit-after-calibration) Probabilities centred within each day; base model refit after calibration
- [D-010](#d-010--the-no-call-band-is-sized-by-coverage-not-a-fixed-threshold) The "No call" band is sized by coverage, not a fixed threshold
- [D-009](#d-009--extra-features-tested-and-dropped) Extra features tested and dropped
- [D-007](#d-007--explanations-use-fixed-templates-not-an-llm-for-now) Explanations use fixed templates, not an LLM (for now)
- [D-005](#d-005--bearish-leans-kept) Bearish leans kept

</details>

<details><summary><b>The ledger, data and API</b> (6)</summary>

- [D-045](#d-045--no-verdict-on-a-call-until-its-scored) No verdict on a call until it's scored
- [D-021](#d-021--offline-show-the-last-saved-calls-never-stale-data-silently) Offline: show the last saved calls, never stale data silently
- [D-016](#d-016--a-thin-read-only-api-that-shares-the-model-cards-scoring-code) A thin, read-only API that shares the model card's scoring code
- [D-015](#d-015--ledger-integrity-rules-are-enforced-by-the-system-not-by-promise) Ledger integrity rules are enforced by the system, not by promise
- [D-014](#d-014--weekly-retrain-daily-predict-and-score-models-stored-in-the-database) Weekly retrain, daily predict-and-score; models stored in the database
- [D-006](#d-006--live-track-record-kept-separate-from-the-backtest) Live track record kept separate from the backtest

</details>

<details><summary><b>The time machine</b> (6)</summary>

- [D-050](#d-050--demergers-credit-the-new-companys-shares-in-the-time-machine) Demergers credit the new company's shares in the time machine
- [D-049](#d-049--gold-in-the-time-machine-and-no-prices-on-split-glitch-days) Gold in the time machine, and no prices on split glitch days
- [D-044](#d-044--the-time-machines-prices-as-a-static-file) The time machine's prices as a static file
- [D-041](#d-041--show-how-to-play-dont-tell) Show how to play, don't tell
- [D-040](#d-040--interruptions-a-report-card-and-lessons) Interruptions, a report card and lessons
- [D-039](#d-039--the-time-machines-rules-and-engine) The time machine's rules and engine

</details>

<details><summary><b>Screens and design</b> (13)</summary>

- [D-051](#d-051--beige-theme-with-a-lightdark-toggle-and-visuals-before-sentences) Beige theme with a light/dark toggle, and visuals before sentences
- [D-038](#d-038--a-workspace-for-today-on-laptops) A workspace for Today on laptops
- [D-036](#d-036--calm-motion-that-makes-the-site-feel-alive-not-live) Calm motion that makes the site feel alive, not live
- [D-035](#d-035--every-no-call-says-why) Every "No call" says why
- [D-034](#d-034--english-and-hindi-with-a-glossary) English and Hindi, with a glossary
- [D-031](#d-031--an-adaptive-landing-page-market-first-until-there-are-calls) An adaptive landing page: market first until there are calls
- [D-030](#d-030--market-movers-and-a-screener-across-the-whole-nifty-50) Market movers and a screener across the whole NIFTY 50
- [D-029](#d-029--an-interactive-chart-library-standard-candle-colours-full-history) An interactive chart library, standard candle colours, full history
- [D-028](#d-028--daily-candlestick-charts-in-neutral-ink-as-an-explainer) Daily candlestick charts, in neutral ink, as an explainer
- [D-026](#d-026--fill-the-wait-with-data-we-already-hold-every-section-starts-closed) Fill the wait with data we already hold; every section starts closed
- [D-025](#d-025--show-calls-in-progress-once-a-day-no-live-prices) Show calls in progress, once a day; no live prices
- [D-020](#d-020--a-custom-svg-price-chart-instead-of-a-charting-library) A custom SVG price chart instead of a charting library
- [D-018](#d-018--installable-web-app-pwa-calm-editorial-design-details-on-demand) Installable web app (PWA), calm editorial design, details on demand

</details>

<details><summary><b>News</b> (2)</summary>

- [D-042](#d-042--news-off-until-a-source-allows-public-display) News off until a source allows public display
- [D-037](#d-037--news-as-context-for-a-move-never-as-a-tip) News as context for a move, never as a tip

</details>

<details><summary><b>Running it every day</b> (3)</summary>

- [D-048](#d-048--an-outside-scheduler-starts-the-daily-job-on-time) An outside scheduler starts the daily job on time
- [D-047](#d-047--run-the-daily-job-many-times-a-day-and-alert-on-a-missed-window) Run the daily job many times a day, and alert on a missed window
- [D-043](#d-043--alerts-for-missed-runs-and-a-keepalive) Alerts for missed runs, and a keepalive

</details>

## All decisions, newest first


---

### D-051 · Beige theme with a light/dark toggle, and visuals before sentences
**Date:** 2026-12-26
**Decision:**
- The palette moves from cool grey to warm beige: paper-like light (`#f3ede3` page, `#fbf8f2` cards) and warm charcoal dark (`#14120f`). A sun/moon button in the header switches between them. Until the reader picks, the theme follows the device. The choice is saved on the device (`parakh.theme`), and a small script in `index.html` applies it before the first paint. Charts re-theme when it changes. Every text colour passes WCAG AA on page, card and chip backgrounds in both themes, and the blue/orange colours stay reserved for bullish and bearish leans.
- Where a number or comparison was told in a sentence, it is now drawn, and the sentence is kept only where it carries meaning that can't be drawn:
  - Hit rates are dots on a 40–60% track with a coin-flip mark (`components/Viz.tsx`).
  - A call's receipt is three of these meters: all testing, the unseen years and the stock, the last with its likely range.
  - Calls in progress show the gap to the index as a bar.
  - The latest day under each chart is a low–high strip, with the sentence kept for screen readers.
  - The Today tiles show bars for scored calls, the hit rate and the bullish/bearish split.
  - Practice periods show the NIFTY 50's shape over each period.
  - Track record leads with its charts, and adds a bar chart of the edge against trading costs.
  - How it works opens with the method as four steps. Each topic has a one-line answer and opens for detail.
- Caveats that were always on screen (survivorship, adjusted prices, overlapping calls) moved into a one-tap disclosure next to what they qualify.
**Why:** Beginners skim. Long receipts and footnotes on every card buried the comparison that matters, which is "is this better than a coin flip?", and a dot beside the 50% mark shows it at a glance. The grey theme read as a generic dashboard; the beige matches the touchstone-and-gold idea behind the name.
**Alternatives:** Keeping dark mode automatic only (the reader can't override it in a bright room); a three-way light/dark/system control (more than this needs: picking either mode once is enough, and clearing site data returns to following the device); dropping the caveats (they're part of being honest, so they stay one tap away).

---

### D-050 · Demergers credit the new company's shares in the time machine
**Date:** 2026-12-26
**Decision:** A demerger listed in `config.DEMERGERS` gives every holder of the parent, at the close before the record date, `ratio` shares of the new company. The engine credits them before that morning's orders fill. Until the new company lists, its shares are valued at the share of the parent's value the exchange's price discovery moved to it, and can't be traded (a close, no open). Part of the parent's cost moves to the new shares in the same proportion. The new company isn't offered in the market list, since it isn't a NIFTY 50 member, but holders can sell it once it lists. The first entry is Tata Motors: 1 TMCV share per share on 14 Oct 2025. Price discovery valued the passenger-vehicles business at ₹400 against the previous close of ₹660.75, so 39.5% of the value moved to TMCV, which listed on 12 Nov 2025.
**Why:** Yahoo doesn't adjust for demergers, so TMPV falls 40% on 14 Oct 2025 and stays there. The game showed a holder losing that value, which no real shareholder did. On real prices, ₹1 lakh of Tata Motors bought on 1 Sep 2025 is now worth ₹95,654 on 13 Oct and ₹95,000 on 14 Oct (it showed a 40% fall before), then ₹1,05,703 when TMCV listed, since TMCV listed above the value price discovery gave it.
**Alternatives:** Scaling TMPV's earlier prices down by 39.5%, as data vendors do (simpler, but drops TMCV's 27% rise up to its listing, about a 10% gain for a holder); offering TMCV in the market list (not a NIFTY 50 member); the 68.85% / 31.15% cost split Tata Motors published for tax (it's for capital-gains purposes; the value split keeps both holdings' gains comparable on the record date).

---

### D-049 · Gold in the time machine, and no prices on split glitch days
**Date:** 2026-12-17
**Decision:**
- GOLDBEES, a real gold ETF, can be bought in the time machine next to NIFTYBEES. It is charged no STT, because STT applies only to shares and equity funds. A game where you bought gold adds a report-card note comparing gold with the index fund over the period, and a "What gold does" lesson. Gold is kept out of the survivorship and "one stock" notes, which don't apply to it. The benchmark stays the index fund.
- Days where the feed shows a price on the wrong side of a split and then snaps back are dropped when the API builds the simulator's prices (`ml/clean.py`). The rule: more than halved or doubled against the last good day, and back within 5 days. It applies to 4 rows in all the data: NIFTYBEES (1:10 split) and GOLDBEES (1:100) on 19 and 20 Dec 2019. Those days have no price, like any other day without trading.
**Why:** Gold is the asset most Indian families already own, and "gold or the index fund" is a question beginners actually ask. A gold ETF answers it with the same rules as the rest of the game, unlike MCX futures (leverage, lot sizes, expiries) or crypto (24-hour trading, a different tax regime). Checking GOLDBEES's history turned up the December 2019 glitch, which was already live for NIFTYBEES: a game spanning that week saw a fake 90% fall, and an order filling on those days got ten times the units.
**Alternatives:** Dropping them at download (the rows already stored would stay, since the daily job only adds and updates prices); hand-listing the bad dates (misses the next glitch); SGBs (not tradable day to day, and their interest would need modelling).
**Open:** Tata Motors (TMPV) falls about 40% on 14 Oct 2025 because of its demerger, and the game doesn't give holders the new company's shares. That's a real move, so the glitch rule rightly keeps it, but it still overstates the loss. It needs a corporate-action fix of its own. *Fixed by D-050.*

---

### D-048 · An outside scheduler starts the daily job on time
**Date:** 2026-12-15
**Decision:** cron-job.org (free) starts the daily workflow through GitHub's `workflow_dispatch` API at 16:20, 17:20, 20:20 and 23:20 IST, Monday–Friday. It uses a fine-grained GitHub token limited to this repository with only "Actions: read and write". The GitHub `schedule` runs from D-047 stay as a backup.
**Why:** The 13 runs a day from D-047 still missed 16 Nov. GitHub started nothing between 15:42 IST (before the 16:00 cutoff) and 02:09 IST (after Yahoo had dropped the close), and the session stays a permanent gap (D-015). cron-job.org starts jobs on the minute, so the first run lands about 20 minutes after the close is final. Re-running is safe (D-015), so the extra runs cost nothing.
**Alternatives:** Vercel Cron (no new account, but the free plan only promises to run within the scheduled hour, and it needs a serverless function); Cloudflare Workers cron (another account and code to deploy); a paid Render cron job; more GitHub `schedule` lines (same late starts).

---

### D-047 · Run the daily job many times a day, and alert on a missed window
**Date:** 2026-11-09
**Decision:** Run `jobs.daily` 13 times on weekdays (16:07–22:13 IST, then 05:17–08:23 IST for the previous session) and twice on Saturday, at odd minutes. Rebuild the site only when calls were published, and send healthchecks.io a fail ping when a session's calls miss their publish window.
**Why:** No calls were published for 2–6 Nov, and every run still reported "ok". Two things lined up. Yahoo shows a session's close only until midnight IST, then drops it until a batch rewrites it the next morning. And GitHub started scheduled runs 6–7 hours late, so the 18:00 IST run landed after midnight and the 07:30 IST run after the 09:15 deadline. More runs, at minutes GitHub delays less, put at least one run in each window. The job was already safe to re-run (D-015). A missed window is the failure that matters to users, so it now raises an alert; healthchecks.io emails once per change, not per run.
**Alternatives:** An external scheduler calling `workflow_dispatch` (more reliable timing, but another account and a token to manage); a paid cron on Render; another price source with predictable timing (licensing, D-046); publishing late (breaks the before-the-open rule, D-015).

---

### D-046 · What Parakh is, for data terms and regulation
**Date:** 2026-10-25
**Decision:** Parakh is a personal, non-commercial portfolio project that demonstrates data and product skills on public market data. It keeps using Yahoo Finance data via `yfinance` and showing named-stock leans, with the disclaimer stating this plainly.
**Why:** The owner checked both questions: `yfinance` is widely used for projects of this kind, and SEBI's rules on unregistered advice and finfluencers were reviewed for a personal skills showcase that offers no paid service and solicits no one. Reviewers raised both points after D-042, so the position is written down rather than left implicit. If Parakh ever became a public service with users relying on it, both would need revisiting: licensed price and index data, and either registration or signals delayed past SEBI's limit for education.
**Alternatives:** Licensed end-of-day data (cost); publishing each lean 3 months late to stay within SEBI's reported rule for educators using price data (changes the product's core); removing bulk downloads of price data.

---

### D-045 · No verdict on a call until it's scored
**Date:** 2026-10-25
**Decision:** Calls in progress show how far ahead of or behind the index they are, and "Not a result yet", instead of "On track so far" or "Off track so far".
**Why:** A day or two of a 5-day call is noise. Labelling it on or off track, right next to text saying nothing is a result yet, invites a beginner to read noise as a result, the habit Parakh exists to break. A reviewer pointed it out.
**Alternatives:** Showing the verdict only from day 3 (still noise, and harder to explain).

---

### D-044 · The time machine's prices as a static file
**Date:** 2026-10-25
**Decision:** Before each build, `frontend/scripts/fetch-sim-prices.mjs` saves the price history to `public/sim-prices.json`, which Vercel's CDN serves. Practice reads that file first and only falls back to the API. The daily job triggers a Vercel rebuild (an optional deploy hook) so the file includes each new close. The PWA caches it, refreshing in the background.
**Why:** The game runs entirely in the browser, yet it waited on the API, which sleeps on Render's free plan. A tester saw loading placeholders and a "can take up to a minute" notice. The keep-warm workflow doesn't prevent this: GitHub runs frequent schedules hours late.
*Update, 25 Oct: the keep-warm workflow is removed. GitHub ran its 10-minute schedule hours apart, so it never kept the API awake, yet it used about 100 runs a day.*
**Alternatives:** A paid always-on API host (cost); committing the file to the repository daily (2 MB of churn in the history); caching the proxied API response at the CDN (depends on Vercel's handling of external rewrites).

---

### D-043 · Alerts for missed runs, and a keepalive
**Date:** 2026-10-24
**Decision:** The daily job and the weekly retrain each finish by pinging healthchecks.io: a success ping, or `/fail` if a step failed. healthchecks.io knows each schedule and emails if a run fails or doesn't arrive in its grace period. A monthly keepalive workflow re-enables every scheduled workflow through GitHub's API, and pings its own check. Pings are skipped until their `HEALTHCHECK_*_URL` secrets are set.
**Why:** The failure that matters is silence. GitHub turns off scheduled workflows in a public repository after 60 days without activity, and an Actions outage or a broken secret stops every job. Anything that runs inside GitHub stops with it and can't report its own absence, so the check has to live outside: a dead man's switch. The keepalive should stop the 60-day shutdown from happening, and the outside check notices if it does anyway. The app's "data may be delayed" banner tells users; this tells the owner first.
**Alternatives:** GitHub's own failure emails (silent when nothing runs); a watchdog workflow (switched off along with everything else); dummy commits to stay active (noise in the history).

---

### D-042 · News off until a source allows public display
**Date:** 2026-10-24
**Decision:** News is switched off: the schedule is removed, the 502 stored headlines are deleted, and the app hides the news card and stock-page section behind one flag (`NEWS_ENABLED`). The job, the table and the endpoint stay, for a future source.
**Why:** Every Google News feed carries this notice: "This XML feed is made available solely for the purpose of rendering Google News results within a personal feed reader for personal, non-commercial use. Any other use of the feed is expressly prohibited." A public website is other use, however non-commercial the project, so D-037's source was the wrong one; checking the feed's own terms should have come before building on it. Showing the source and linking out doesn't change that.
**Next:** publishers' own RSS feeds (business sections of English and Hindi newspapers), each used only after reading its terms, with the company matching from D-037 on top.
**Alternatives:** Keep it and add "via Google News" (credit doesn't grant permission); NSE corporate announcements (official, but they block automated access and aren't news as such).

---

### D-041 · Show how to play, don't tell
**Date:** 2026-10-24
**Decision:**
- **Setup screen:** a three-step picture strip (buy the index fund or any stock → press Play → did you beat the index fund?), with each picture drawn from the game's own pieces.
- **First game:** a five-step tour that dims the page and spotlights the real parts of the screen: your money against the index fund, the index fund's Buy button, Play, the interruptions and the report card. One short line per step, Skip and Back, reopened from "How to play". It's shown once per device.
- **Nudges:** until the first order, a "Start with a buy" card at the top offers a one-tap "Buy the index fund", and the fund's Buy button pulses. Once an order is waiting, Play pulses with "Now press Play". *Update, 25 Oct: the card used to disappear after the first order, moving Play up by about 90px under a tester's click. It is now one strip of fixed height whose words change (start with a buy → now press Play → pause any time).*
- **Orders:** buy by rupees or by shares; sell any number of shares. Amounts use a text field with Indian grouping that can be empty, replacing a number field that kept a leading zero ("01000").
**Why:** In the first real test, the player couldn't tell where to start, put about ₹1,000 into the fund, left 98.6% in cash, and got a report card about idle cash. The game's rules were fine; the first minute wasn't. Beginners learn a game by being shown its pieces in place, not by reading paragraphs.
**Alternatives:** A written how-to page (skipped by most players); a video (heavy, and goes out of date with every change).

---

### D-040 · Interruptions, a report card and lessons
**Date:** 2026-10-24
**Decision:**
- **Interruptions:** playback, and skipping ahead, stop on the first market fall (10% in 10 trading days), market rise (10% in 20) or portfolio fall (15% below its peak), at most once every 21 trading days, and the portfolio prompt once per fall (it can only return after a new high). Time stands still until the player answers. Three equal choices: hold, sell (everything in a fall; half in a rise) or buy more (cash into the index fund). The dialog shows only what was known that day.
- **Report card:** you against the index fund (value, return, worst fall, trades, charges), then notes on what the choices were followed by: each answer and what the index fund did over the next month, sales made in a fall, many trades, cash left idle (30%+), one stock holding half the money, picking from today's index, SIP instalments, and the result itself (a win is called luck; a loss names the index fund's advantages).
- **Finished games** show only the report card, with the you-against-the-fund chart for the whole period inside it; the trading screen is hidden because nothing on it can be used any more.
- **Lessons:** ten short cards (selling in a fall, buying after a rise, time in the market, charges, idle cash, one basket, one win isn't proof, why the index fund is hard to beat, survivorship bias, SIPs), each shown only when a note points at it. English and Hindi.
**Why:** The game teaches through the moments that matter: a fall, a rally, your own money shrinking. Stopping to ask makes the choice deliberate, and the report shows what followed without saying what the player should have done; hindsight is easy, and one period proves little either way. In testing, selling in March 2020 and buying back in April happened to beat the fund by ₹16,817, and the report calls that luck.
**Alternatives:** Scoring choices as right or wrong (claims a certainty nobody had); tips during play ("hold!"), which would answer the question for the player.

---

### D-039 · The time machine's rules and engine
**Date:** 2026-10-24
**Decision:**
- **Engine:** pure TypeScript functions (`frontend/src/lib/sim/`) from a game (start and end day, starting cash, optional SIP, and the player's orders) to everything that happened. Only the orders are saved, so a game can be resumed or replayed exactly.
- **Trading rules:** orders placed after a day's close fill at the next day's open; whole shares only; sells fill before buys on the same morning; a stock can only be bought once it has a price (after listing); holdings are valued at each close.
- **Charges:** a zero-brokerage broker's delivery charges (Zerodha, 2025): STT 0.1% each way on shares (0.001% on ETF sales), NSE and SEBI fees, 0.015% stamp duty on buys, 18% GST on fees, and ₹15.93 per stock sold. A ₹1 lakh round trip costs about 0.24%. No taxes in this version.
- **Adjusted prices:** prices come from Yahoo adjusted for later splits, bonuses and dividends, so per-share prices differ from what traded at the time (HDFC Bank was about ₹895 on 13 Apr 2020; the game shows ₹417), while rupee returns, dividends included, are right. The app says so. Real traded prices can't be rebuilt from Yahoo: its split table misses some bonus issues (Bajaj Finance's 2025 bonus). That needs NSE's own daily price files, which is planned research.
- **Index fund:** NIFTYBEES, a real NIFTY 50 ETF, because the index level leaves out dividends (in 2020 the ETF returned 15.2% against the index's 14.8%). The benchmark is the same money, at the same times, put into it and left alone.
- **Prices:** one cached endpoint (`/api/sim/prices`) serves every stock's open and close since 2016 on a clean calendar (a day counts only if most stocks traded), about 740 KB compressed.
- **Where it lives:** a Practice tab, second after Today. A game is saved on the device (settings and orders only), so it can be resumed later; there are no accounts (D-033).
- **Interruptions:** the market falling 10% within 10 trading days, rising 10% within 20, or your portfolio falling 15% from its peak; at most one every 21 trading days.
- **Scenarios:** the 2020 crash, the 2021 rally, a flat 18 months (Oct 2021 to Mar 2023, within 5% of where it started), a SIP from 2016 (every instalment, including the first, goes straight into the index fund, so a SIP left alone matches its benchmark exactly), and a mystery window of 250–500 trading days from a seeded random start, with the dates hidden.
**Why:** The lesson has to come from real prices and real costs, or the game teaches the wrong thing. On the 2020 data, ₹1 lakh left in the index fund ends at ₹1,12,903 despite a 37% fall; the same money sold on 23 March and bought back on 1 June ends at ₹95,159.
**Alternatives:** Server-side simulation (needs accounts and storage); the index level as the fund (overstates stock-picking by leaving out dividends); fractional shares (not how NSE works).

---

### D-038 · A workspace for Today on laptops
**Date:** 2026-10-24
**Decision:**
- On laptops, Today is a master–detail workspace: the 20 stocks in a sticky list on the left (calls first, then the no-calls ordered by how close they came, with their bars), the selected stock's chart, reasons, progress and news in the middle, and a rail with what to look at next, market movers, the live record and how to read a call. Calls in progress sit under the detail as a compact table.
- The selected stock is kept in the URL (`/?stock=TCS`), so a link opens on it.
- The page widens from about 1,150px to 1,600px. How it works gets a sticky "On this page" list beside its reading column, and Market movers drops its sparklines when the card is narrow.
- Phones keep the scrolling feed (D-031) unchanged.
**Why:** The phone layout stretched to a laptop made one long column, nearly 3,000px tall, with empty margins. Three working mockups (a three-column dashboard, horizontal bands with tabs, and this workspace) were compared on real data; the workspace was the most horizontal, about a third shorter, and gives the no-calls room to be explored rather than collapsed.
**Alternatives:** A three-column dashboard (busiest, cramped left column); horizontal bands with tabs (calm, but an overview with news a tab away).

---

### D-037 · News as context for a move, never as a tip
**Date:** 2026-10-24
*Paused by D-042: the feed's terms don't allow showing it in a public app.*
**Decision:**
- Headlines for all 50 NIFTY stocks come from Google News RSS searches, every 3 hours (`jobs/news.py`, its own workflow so it can never delay the day's calls). Hindi mode shows headlines from the Hindi edition.
- Only the headline, source, time and link are stored; the article opens on the publisher's site. No article text and no AI summaries.
- A headline counts for a stock only if its title names the company (hand-written English and Devanagari names, with look-alikes excluded: Severn Trent, Titan Biotech, Reliance Power) and is about the business (results, deals, shares, ₹ crore, नतीजे, मुनाफा).
- Tips are dropped: "stocks to buy", "target price", "upside", price predictions, chart-pattern signals, "BUY रेटिंग", and sources that publish signals rather than reporting.
- Today groups headlines under the stocks that moved most ("why did they move?"); each stock page lists its own. Every list ends with "by the time news reaches you, the price has usually already moved", linked to *priced in* in the glossary.
- No scrolling ticker; a calm list, newest first.
**Why:** "Why did this stock move?" is the first question a beginner asks, and headlines answer it. But a news feed can quietly teach trading on headlines, the habit Parakh exists to counter (D-001, D-033), so it shows news as context and filters out the tips that news sites mix in.
**Known limit:** the company, business and tip filters are keyword lists, so they leak both ways. Before launch a Facebook post ("Buy TCS Futures: SL 2475 Tgt 2535") got through, and genuine headlines that happen to mention "target" or "options" are dropped. They reduce tips; they can't guarantee none.
**Alternatives:** Publisher RSS feeds (not per company); NSE/BSE announcements (official, but block automated access); paid news APIs (free tiers are development-only); AI summaries of articles (copyright grey area, and summaries can get facts wrong).

---

### D-036 · Calm motion that makes the site feel alive, not live
**Date:** 2026-10-24
**Decision:**
- Hover and press feedback everywhere: clickable cards rise slightly, static cards darken their edge, rows highlight, text links underline, buttons give a little when pressed.
- Sections slide open instead of snapping; pages fade up in a short stagger, and page changes cross-fade.
- Key numbers count up once, bars and day trackers fill, and sparklines draw themselves. Loading shows grey shapes in the page's layout.
- Today shows when the next calls are due ("after Monday's close · in 2d 3h") and a "What to look at next" card built from the day's data: the clearest call, the stock that came closest to one, a call in progress, and the glossary.
- Hovers take about 150 ms and entrances about 350 ms. Everything is off for readers who ask for reduced motion.
**Why:** With almost no motion, the site read as a static report. Feedback on every interaction and content that changes with each day's data make it feel responsive, without pretending to be a live ticker: the data still changes once a day (D-025).
**Alternatives:** Scrolling tickers or flashing prices (dishonest for once-a-day data); an animation library (CSS covers all of this, at no extra download).

---

### D-035 · Every "No call" says why
**Date:** 2026-10-24
**Decision:** Under the reversal rule, each no-call stock on Today shows how far it moved against the average of the 20 last week, where that day's calls on the same side began, and a bar for how close it came. The API works this out at read time from the stored factors, so the ledger is untouched. Multi-factor models have no single line, so they keep the generic sentence.
**Why:** On a typical day 15 or 16 of the 20 stocks get no call (by design, D-010), and "the signals are mixed or weak" made the app look broken or lazy. A concrete reason ("3.5% behind the average; calls started at 3.8%") turns the biggest box on the page into a lesson in how the rule works.
**Alternatives:** Explaining it once in How it works (nobody connects it to the box); showing the probability (meaningless to a beginner).

---

### D-034 · English and Hindi, with a glossary
**Date:** 2026-10-24
**Decision:**
- Text lives in typed dictionaries (`frontend/src/i18n/en.ts` is the source, and `hi.ts` must match its shape), so a missing Hindi string fails the build. No i18n library.
- Hindi is simple everyday Hindi that keeps the English market words people actually use (stock, index, call, SIP).
- A language toggle in the header, remembered on the device and set on `<html lang>`. Pages not yet translated say so.
- Phase 15 translates the shell, Today and its components, and the glossary. Factor sentences are rebuilt in Hindi from the stored feature values.
- A glossary of about 25 terms, each with a plain definition and an example. Any dotted word opens it in a native popover.
- IBM Plex Sans Devanagari, which only downloads when Hindi text is on screen.
**Why:** The primary user is a beginner, and many beginners in India are more comfortable in Hindi. Jargon is the first wall they hit, so the meaning should be one tap away where the word appears.
**Alternatives:** react-i18next (string keys with no type checking, and a dependency for about 300 strings); pure Hindi terms such as सूचकांक (more correct, harder for beginners); Hinglish in Roman script (informal, and harder to read at length).

---

### D-033 · From signals to practice
**Date:** 2026-10-24
**Decision:** Keep the honest signals, and make the core of the product a fast simulator: a "time machine" that replays real past markets with virtual money, judged against simply holding a NIFTY 50 index fund. Cut user accounts, a live "make your own call" game, leaderboards and taxes.
**Why:** Testing showed Parakh's own signal can't reliably beat a coin flip (D-024). For a beginner, the most useful lesson is exactly that, and it's learned best by trying and failing with fake money, not by reading. Lessons are everywhere online; practice with honest feedback isn't. Accounts add sign-in and privacy work without adding to that lesson, and a live game takes 5 days per result, which is too slow to learn from. Leaderboards on returns reward gambling.
**Alternatives:** A lesson course (already plentiful online); live virtual trading like existing apps (slow, and it rewards luck); keeping Parakh signals-only (an honest dead end for the user).

---

### D-032 · One label for every call
**Date:** 2026-10-24
**Decision:** Drop the *Stronger edge* tier. Every call is labelled *Slight edge*, and its receipt shows the hit rate of all testing calls (51.4%), not of its tier. Calls already published keep the label they were published with, since the ledger can't be edited. *Update, 25 Oct: the app showed those stored labels for days, contradicting this decision, so every screen now shows one label; only the ledger table and CSV keep the stored value, with a note.* *Note: the finding came from the SQL analysis across all years, holdout included. It's a product decision about a label, not a model choice, but it does use the holdout years.*
**Why:** The SQL analysis (`analysis/track_record_sql.ipynb`, section 2) found the tiers don't sort calls: *Stronger edge* calls were right 50.9% of the time and *Slight edge* calls 51.8%, and the top probability decile beat the index less often than the middle ones. On the Today screen, a beginner saw "Stronger edge" next to the lower number. A label that claims more confidence than the record supports breaks the product's main promise (D-001).
**Alternatives:** Renaming the tiers to describe signal strength rather than accuracy (honest but clunky, and tells a user nothing they can act on); showing both tiers' rates on every card (transparent but confusing for a beginner).

---

### D-031 · An adaptive landing page: market first until there are calls
**Date:** 2026-10-22
**Decision:**
- Today opens with four key numbers: the live record (day, published, scored), how many live calls have been right so far, the testing hit rate against a coin flip, and today's calls.
- Before any live calls exist, the NIFTY 50 chart (two-thirds width) and Market movers (one-third) come first, with the first-calls notice below them.
- Once calls are published, today's calls (three across) move to the top and the market row follows.
- Calls in progress and the recent testing calls sit beside the live record and "How to read a call".
- Short movers lists only show genuine moves: a stock that fell isn't listed as a top gainer. The screener still sorts every stock.
**Why:** The old layout stacked the chart above everything and left the sidebar half empty. With no live calls yet, the market data is what makes the page worth opening. Once calls flow daily, they are the reason to visit, so they lead.
**Alternatives:** Market-first always (calls get buried once they exist); calls-first always (an empty-looking page until the first calls).

---

### D-030 · Market movers and a screener across the whole NIFTY 50
**Date:** 2026-10-22
**Decision:**
- Today has a Market movers card covering all 50 NIFTY 50 stocks:
  - gainers and losers over 1 day, 5 days or 1 month;
  - most active by value traded (shares × price), not by share count;
  - unusual volume (the latest day against the stock's own 20-day average);
  - near the 52-week high or low;
  - "Vs the others", the reversal rule's own input, which replaces the separate "What the rule sees" card;
  - a sector filter, and the top 5 per view.
- The Stocks page becomes the full screener, with the same views, search, a "Parakh's 20 only" filter, sortable columns on desktop, and filters kept in the URL.
- The 30 members Parakh doesn't cover are fetched daily for prices only, from a separate download and cache, so they can never reach the model. They are labelled "No Parakh calls", and their stock pages say so instead of promising a call.
- Under gainers and losers, a note computed from Parakh's own history says what happened next: across 528 weeks since 2016, the 5 biggest weekly gainers among Parakh's 20 lagged the NIFTY 50 the next week 53% of the time, and the biggest losers beat it 50% of the time.
- The daily job stores the extra prices inside a savepoint, so a failed download is logged and never costs a day of calls.
**Why:**
- A movers list is the first thing beginners check in any market app. Ranking by share count misleads them, because cheap stocks trade more shares. Ranking by value is a small, genuine lesson.
- Gainer lists feed the FOMO that tips channels exploit. Pairing them with what actually happened next, from our own data, keeps the list honest: chasing gainers hasn't paid, and a bounce-back isn't reliable either.
**Alternatives:** Movers on Parakh's 20 only (thin lists); a separate movers card alongside "What the rule sees" (two cards saying the same thing).

---

### D-029 · An interactive chart library, standard candle colours, full history
**Date:** 2026-10-22
**Decision:**
- The NIFTY 50 and stock charts use TradingView's open-source `lightweight-charts` (Apache-2.0, pinned to 5.2.1). It is loaded lazily, so it doesn't slow the first screen, and it shows the library's small attribution logo.
- Charts show every stored daily candle from 2016, served by `/api/history/{symbol}` (`NIFTY50` for the index).
- You can scroll or pinch to zoom and drag to pan, with 1M to All range buttons.
- A crosshair tooltip next to the candle shows open, high, low, close, the change from the day before and the 20-day average. The plain-words reading stays underneath.
- Candles use the standard green and red. A close line and a 20-day moving average can each be switched on and off.
- On stock pages, past calls are dots in their lean colour, marked ✓ or ✗ once scored, and can be hidden.
**Why:** After trying the hand-drawn version, the user found it too static and hard to read. A chart beginners will recognise from broker apps, and can zoom into, teaches more than a fixed picture. Over about 2,600 candles, zoom and pan were not worth building by hand.
**Supersedes:** D-020 (the custom SVG chart) and D-028's hollow-and-filled colours. The plain-words readings, daily-only data (D-025) and "no indicator overlays beyond the 20-day average" still stand.
**Trade-off:** Green and red now sit beside the blue and orange lean colours. Leans always carry an icon and a label, so they stay distinguishable without relying on colour.

---

### D-028 · Daily candlestick charts, in neutral ink, as an explainer
**Date:** 2026-10-22
**Decision:**
- Today opens with a NIFTY 50 card: a year of daily candles (3 months shown first), the latest open, high, low and close, the 1-day, 5-day and 1-month moves, and a plain-words reading of any candle you tap or hover.
- Stock charts get a Line/Candles toggle; past-call markers sit above the candles.
- How it works explains how to read a candle, including the common trap that a candle compares the close with that day's open, not with the day before.
- Candles are neutral: hollow when the day closed above its open, filled when it closed below. They are not green and red.
- Still daily candles from stored closes (D-025). There are no indicator overlays, drawing tools or intraday candles.
**Why:**
- Candlesticks are the first chart a beginner sees in any broker app, and almost no one explains them. Reading one in words is genuinely educational, and it makes the landing screen show real data from the first visit.
- Blue and orange already mean bullish and bearish *lean* across Parakh. Green and red candles would add a second colour language on the same screen. Hollow and filled is the classic alternative, and it is colour-blind safe.
- Indicators and pattern tools are what make an app feel like a trading terminal, and they invite pattern-chasing. Whether common candle patterns predict anything goes into the research pass as a pre-registered test, rather than being implied by the UI.
**Alternatives:** TradingView's `lightweight-charts` (quicker to add, but it brings the trader look and a dependency, as in D-020); green and red candles (familiar, but they clash with the lean colours).

---

### D-026 · Fill the wait with data we already hold; every section starts closed
**Date:** 2026-10-22
**Decision:**
- Today shows a NIFTY 50 strip (last close, the day's move, the 5-day move) and "What the rule sees": all 20 stocks ranked by their last 5 days against the average of the 20, which is the reversal rule's only input.
- Until live calls have results, Today also shows the latest testing calls and how they turned out, under a dashed *Simulated* badge. Track record always shows them.
- The Stocks list shows each stock's last close, 5-day move, a 1-month sparkline, and its testing hit rate with a likely range.
- Every section starts closed, on desktop too, and opens on tap. Summary lines keep the key number, receipt or warning visible (an update to D-018).
- The daily job also runs at 21:00 and 07:30 IST. On 21 Oct, Yahoo had the stocks' closes hours before the NIFTY 50's, and the 18:00 run alone missed the publish window.
**Why:**
- Before the first results, the app only showed what Parakh had published, which was nothing. The stored prices and the backtest already answer "what is the rule looking at?" and "what does a scored call look like?" without any new data source.
- A third-party "real-time NSE" API was considered and rejected: it wraps Yahoo's unofficial endpoints (the same source as yfinance), and its public instance is a bare IP over plain HTTP with no stated terms. Licensed real-time NSE data needs a paid vendor (D-025).
- Recent testing calls are shown even when they look bad (15 of 44 right in early October), because hiding a bad patch would be cherry-picking.
**Alternatives:** Intraday prices (D-025); keeping desktop sections open (more visible, but the user found long open pages harder to scan).

---

### D-025 · Show calls in progress, once a day; no live prices
**Date:** 2026-10-22
**Decision:**
- The Today page lists earlier calls that are still inside their 5 trading days.
- Each call shows "day N of 5", the stock's and the NIFTY 50's moves since the call's close, the gap between them, a small chart of that gap after each day, and "on track so far" or "off track so far".
- It updates once a day from the closes the daily job already stores. There are no intraday prices or charts.
- Progress uses the same session counting as scoring, so a call's day-5 figure is the outcome it gets (`ledger.scoring.progress`, tested against `score`).
- The status is styled as provisional: a dashed chip, never the bullish/bearish colours, and the section says nothing in it is a result yet.
**Why:**
- Between publishing and scoring, a call used to be invisible for a week. Showing that week makes the ledger visible as it builds, which matters most in the first months, before the live hit rate means anything.
- Live intraday prices would turn an educational tool into a trading screen. Mid-session swings mean nothing for a 5-day call and recreate the tips-group thrill Parakh is positioned against. Redistributing real-time NSE data also needs a licence.
**Alternatives:** Live intraday prices and charts (rejected for the reasons above); a 15-minute-delayed "so far today" figure on open calls only (possible later, if users ask for it).

---

### D-024 · Publish the reversal rule; show per-stock ranges
**Date:** 2026-10-22
**Decision:**
- Parakh's calls now come from the one-line reversal rule (`reversal-20261012`), not LightGBM.
- The weekly retrain applies the D-022 rules automatically: the simplest model wins unless a more complex one passes the bar and beats its research-window IC by at least 0.005. The research window stays fixed at 2019–2024.
- Each stock's testing hit rate is shown with a 95% range. It counts one result per stock-week, because calls on the same stock in the same week share most of their price move.
**Why:**
- Research years 2019–2024: the rule passed (IC 0.029, t 2.39, 1 negative year). LightGBM failed (IC 0.034, t 1.80). Logistic regression failed (IC 0.010, t 1.05).
- Of the pre-registered LightGBM features, only NIFTY 50 volatility reached t ≥ 2 (t 2.01). Its IC beat the rule's by 0.0046, under the 0.005 margin. Reversal × volatility (t 1.27), volume shock (t 1.29) and all three together (t 1.72) failed.
- 10- and 20-day horizons were weaker than 5 days for both the rule and LightGBM.
- Holdout 2025–26, checked once: the rule had IC 0.018 (t 0.98) and 48.8% of calls right; LightGBM had IC 0.037 (t 1.22) and 52.1%. Neither is significant. Switching on this result would have meant choosing on the holdout, so the pre-registered choice stands, and the model card reports the holdout as it came out. *Later weekly retrains re-download revised prices, so these figures move a little (the model card has the current run); the holdout is still only reported, never used to choose.*
- Per-stock spread was mostly noise. Under the rule, no stock's range is wholly below 50%, and the old model's worst stock (ICICI Bank, 44.2%) is at 55.0%. The D-019 warning stays, now with the range and a note on whether it includes 50%.
**Alternatives:** Ship LightGBM and log a deviation (better holdout numbers, but no clean test left); publish both and let the live ledger decide (needs a second set of calls in the ledger).
**Supersedes:** D-012 (selection by Brier score).

### D-023 · Calibrate on out-of-fold scores; abstain rather than invert
**Date:** 2026-10-22
**Decision:**
- The calibrator is fitted on out-of-fold scores: each year of the training window is scored by a model trained only on earlier years, with a 5-day gap.
- Scores are converted to within-day z-scores before calibrating, so the out-of-fold models and the final model are on the same scale.
- If the calibrator's slope is zero or negative, the model abstains (every stock gets "No call") instead of reversing its ranking.
**Why:**
- The old calibrator was fitted on the latest 20% of each window, about one year of noisy data. In the 2021 fold its slope came out at −0.03, which turned a model with a positive IC (+0.063) into the published −0.054. The model card's "worst year" was this bug.
- Without the z-scores, the "No call" band was sized on differently spread scores, and coverage fell from the 25% target to 8%.
- Models stored before this change keep their original calibration: a flag on the model records which method it uses, and the stored `lightgbm-20261012` gives identical calls under the new code.
**Alternatives:** Only clipping the slope at zero (removes the inversion but still calibrates on one noisy year); isotonic calibration (needs more data than this edge supports).

---

### D-022 · Modelling pass: evaluation rules fixed before any experiment
**Date:** 2026-10-22
**Decision:**
- **Research window:** walk-forward test years 2019–2024 only. **Holdout:** 2025 onwards is evaluated once, at the end, for the chosen setup, and reported as it comes out. It is not used to pick or tune anything.
- **Primary metric:** daily rank IC, the Spearman correlation between each day's probabilities and the stocks' 5-day excess returns, averaged over days. Its t-stat uses every 5th trading day so that overlapping 5-day outcomes aren't counted as independent.
- **A candidate passes if:**
  - IC t-stat ≥ 2.0;
  - at most 1 of the 6 research years has a negative IC;
  - calibration error ≤ 2%.
- **Baseline:** a one-line short-term reversal rule (last week's biggest losers lean bullish). An ML model is chosen only if it passes and its IC beats the rule's by at least 0.005. Otherwise the simpler rule is published.
- **Experiments are listed in advance:** calibration fix; reversal × volatility, volume shock and market-regime features; 10- and 20-day horizons (research only). Anything not on this list needs a new entry.
**Why:**
- Diagnostics on the published backtest showed the edge was not statistically distinguishable from zero (IC 0.021, t ≈ 1.1).
- With an edge this small, trying many variants and keeping the best one would produce a lucky result rather than a real one. Writing the rules down first, and keeping a holdout, is what makes the outcome believable.
**Alternatives:** Tuning on the full 2019–2026 history (more data, but no untouched test); judging by hit rate on calls (depends on the coverage setting and is noisier than IC).

---

### D-021 · Offline: show the last saved calls, never stale data silently
**Date:** 2026-10-22
**Decision:** The PWA precaches the app itself and caches API responses network-first (6-second timeout, kept for 3 days). When the device is offline, a banner says the calls shown are the last ones saved on this device. The CSV download is never cached.
**Why:** A beginner opening the installed app on a train should see something useful, but must never mistake old calls for today's. Network-first means a working connection always wins.
**Alternatives:** Cache-first (faster, but risks showing yesterday's calls as current); no offline support (a blank screen when offline).

### D-020 · A custom SVG price chart instead of a charting library
**Date:** 2026-10-22
**Decision:** The stock page's price chart is a small hand-written SVG component, not TradingView's `lightweight-charts`.
**Why:** The approved design encodes each past call as colour = lean and filled/hollow = right/wrong, which that library's markers can't draw. A trader-style chart with crosshairs and candles also isn't what a beginner needs. The custom chart is about 150 lines, fully accessible (`role="img"` with a text summary) and removes a dependency.
**Alternatives:** `lightweight-charts` (planned in Phase 0); Recharts (heavier, generic styling).

### D-019 · Warn about stocks the model handles badly; don't hide them (yet)
**Date:** 2026-10-22
**Decision:** If a stock's own simulated hit rate is below 50%, its stock page and its call card say so plainly (for example, Titan: "47.1% right in testing, below a coin flip"), and the warning stays visible even when sections are collapsed. Calls on those stocks are still published.
**Why:** Transparency is the product. Quietly dropping weak stocks would make the overall record look better than it is, which is the cherry-picking Parakh exists to oppose. Users can weigh the call themselves.
**Alternatives:** Suppressing calls on stocks below 50% (more protective, but it hides information and flatters the scoreboard).
**Finding:** 8 of the 20 stocks are below 50% in testing (lowest: ICICI Bank at 44.2%; highest: UltraTech Cement at 58.2%). With roughly 300–450 calls per stock, much of that spread could be chance, so the expanded card says "part of that gap from 50% may be chance" rather than implying the model is reliably wrong on those stocks.
**Update:** Per-stock ranges added in D-024; most of the spread was chance.
**Follow-up:** Revisit in a modelling pass before adding more stocks: per-stock or per-sector behaviour, regime features, and whether the repeated "short-term trend below longer-term trend" explanation (3 of 5 calls on 19 Oct) points to a feature that dominates too much.

### D-018 · Installable web app (PWA), calm editorial design, details on demand
**Date:** 2026-10-22
**Decision:**
- One responsive web app that can be installed as a PWA on phones and on Windows/Mac. No native apps.
- A calm, editorial look: IBM Plex Serif and Sans (Plex has a matching Devanagari typeface for the planned Hindi version).
- Blue for bullish and orange for bearish, always with an icon and a label, never colour alone.
- Progressive disclosure on the phone: cards and sections show a summary and expand on tap. (Since D-026 this applies on desktop too.)
- The receipt line and any per-stock warning never collapse.
**Why:**
- Beginners discover stocks on their phones, while recruiters and researchers use laptops; one codebase serves both.
- App stores add cost and review overhead with no benefit for this audience.
- The first mockups were judged "too open and detailed" for a beginner, so detail moved behind taps without hiding the receipts.
**Alternatives:** React Native/Expo apps; Electron/Tauri desktop apps; bright fintech styling.

### D-017 · Name: Parakh
**Date:** 2026-10-22
**Decision:** Rename the product from "SignalForge (working name)" to **Parakh** (परख, to test something's true worth, as a jeweller tests gold).
**Why:** It says what the product does to stock tips, has an easy story to tell, suits an Indian audience and points towards a Hindi version. "Signal" names sound like the paid tips channels Parakh is positioned against.
**Alternatives:** Tilt ("a tilt, not a tip"), Kasauti, Hisaab, Tipcheck, Receipts. Names containing "Nifty" were ruled out (NSE trademark).

### D-016 · A thin, read-only API that shares the model card's scoring code
**Date:** 2026-10-22
**Decision:**
- FastAPI serves precomputed data from Postgres; no model runs at request time, and ML libraries aren't loaded.
- Database sessions are read-only.
- Responses are cached for 5 minutes in memory and through `Cache-Control` headers.
- Live stats are computed with the same `ml.metrics` functions as the model card.
- An empty ledger is a normal, valid state, not an error.
**Why:**
- The ledger changes once a day, so caching costs nothing in freshness.
- Read-only sessions mean an API bug can't touch the receipts.
- Shared scoring code means the live and simulated hit rates are defined the same way.
- The API stays small enough for a free host.

### D-015 · Ledger integrity rules are enforced by the system, not by promise
**Date:** 2026-10-22
**Decision:**
- Postgres triggers reject any `UPDATE` or `DELETE` on published calls and on outcomes.
- Outcomes live in a separate table, so scoring never touches a call.
- A call is published only after its session has fully closed (16:00 IST) and before the next session opens (09:15 IST). If the job misses that window, the day stays as a visible gap instead of being backfilled.
- Every job run is logged in `job_runs`, so gaps can be explained.
**Why:** "Receipts" only mean something if nobody, including us, can quietly edit or backfill them.
**Alternatives:** Publishing a hash of each day's calls to a public place (for example, a git commit). Could be added later as an external proof.

### D-014 · Weekly retrain, daily predict-and-score; models stored in the database
**Date:** 2026-10-22
**Decision:** GitHub Actions runs `jobs.daily` at 18:00 IST on weekdays and `jobs.retrain --publish` on Saturdays. Each model is stored in `model_versions`, and every call records the version that made it. A stored version is never overwritten.
**Why:**
- Calls stay stable through the week instead of shifting with a daily retrain.
- Every call can be traced to the exact model that made it.
- The ledger and its models live in one place.
**Alternatives:** Retraining daily (simpler, but calls drift and versions churn); committing the model file to git (bot commits, and the file history mixes with code).

### D-013 · Reasons say "Biggest factors", not "because"
**Date:** 2026-10-22
**Decision:** The one-line reason lists the factors that pushed the call most (from SHAP), worded as "Biggest factors: …" rather than "because …".
**Why:** The model often bets on reversals (a big weekly gain can push towards *lagging*), and feature effects depend on combinations. "Because it's up 10.9% this week → bearish" sounds illogical to a beginner. "Biggest factors" is faithful to the model without implying simple cause and effect.
**Follow-up:** The How-it-works page should explain reversal effects in plain words.

### D-012 · Model selection by Brier score, simpler model wins ties
**Date:** 2026-10-22
**Decision:** Compare candidates on out-of-sample Brier score; on a tie (difference under 0.00001), pick the simpler model. Result: LightGBM (hit rate 51.2%, calibration error 0.7%) over logistic regression (48.7%, 1.6%).
**Why:** The product promises honest probabilities, so the selection metric rewards calibrated probabilities rather than raw accuracy.

### D-011 · Probabilities centred within each day; base model refit after calibration
**Date:** 2026-10-22
**Decision:** After calibration, centre each day's probabilities on 50%. Fit the calibrator on the latest 20% of the training window, then refit the base model on the whole window.
**Why:** Without centring, the calibrator picked up how often stocks beat the index recently, so whole years became all-bullish or all-bearish (2022: 100% bearish). Since the target is relative, about half the stocks beat the index on any day, so centring is principled. Training only on the first 80% cost signal (AUC fell from 0.512 to 0.500); refitting recovered it.

### D-010 · The "No call" band is sized by coverage, not a fixed threshold
**Date:** 2026-10-22
**Decision:** Each model sizes its "No call" band on its calibration slice so about 25% of stock-days get a call. Calls are split into *Slight edge* and *Stronger edge* (the more confident half).
**Why:** With a weak model, calibrated probabilities sit between about 46% and 54%, so the planned fixed 55%/45% thresholds would almost never trigger and the Today screen would always say "No call". Sizing by coverage keeps the screen useful, and the hit rate shown next to each band keeps it honest. *Stronger edge* calls have done better (51.9% vs 50.6%). *Superseded in part by D-032: under the reversal rule the stronger tier did worse, so there is now one label.*
**Alternatives:** Fixed thresholds (too few calls); always calling the top/bottom N each day (overstates confidence on quiet days).

### D-009 · Extra features tested and dropped
**Date:** 2026-10-22
**Decision:** 12-month momentum, distance from the 52-week high and sector-relative return were tested and not added.
**Why:** AUC moved from 0.5095 to 0.5118 (within noise), and the gap between top- and bottom-ranked stocks didn't improve. They would also cost a year of warm-up data. Simpler model wins.

### D-008 · Target: "beats the NIFTY 50 over 5 days", not "price goes up"
**Date:** 2026-10-22
**Decision:** Predict whether a stock's 5-day return beats the NIFTY 50's.
**Why:** On the absolute target the model had no edge (AUC ≈ 0.50), and its calls followed the market mood (bullish on 98% of stock-days in 2024). The relative target removes market swings, kept a small, steady edge across years in early tests, and fits the user: the honest alternative for a beginner is an index fund, so the question is "is this stock likely to do better than the index?"
**Consequence:** Copy becomes "likely to outperform / lag the NIFTY 50", and the scoreboard benchmark becomes the index fund.

### D-007 · Explanations use fixed templates, not an LLM (for now)
**Date:** 2026-10-22
**Decision:** Turn each prediction's SHAP values into fixed plain-English sentence templates.
**Why:** Explanations must be faithful to what the model actually did. A template can't make up a reason; an LLM can.
**Alternatives:** LLM-generated explanations. Deferred to a later phase, as a layer on top of the SHAP output.

### D-006 · Live track record kept separate from the backtest
**Date:** 2026-10-22
**Decision:** Show two records: a *simulated* backtest and a *live* append-only ledger of calls published before their outcomes were known.
**Why:** Mixing simulated and real results is the most common way trading products overstate performance. The live ledger is the product's main differentiator.
**Consequence:** The live pipeline is built before the frontend, so the record starts growing as early as possible.

### D-005 · Bearish leans kept
**Date:** 2026-10-22
**Decision:** Show Bullish lean, Bearish lean and No call.
**Why:** Even if a beginner can't short, "data suggests waiting" is useful. A bullish-only tool would also look like it only ever says yes.

### D-004 · Wording: "lean", not "Buy/Sell"
**Date:** 2026-10-22
**Decision:** Signals are worded as *Bullish lean* / *Bearish lean*.
**Why:** It keeps the product educational rather than advisory (SEBI research-analyst rules), and it is more honest about uncertainty.

### D-003 · 5-trading-day horizon, 15–20 stocks
**Date:** 2026-10-22
**Decision:** Predict direction over 5 trading days for 15–20 liquid NIFTY 50 stocks (20 chosen; see `ml/config.py`). The target was later changed to performance relative to the index (D-008).
**Why:** Next-day direction is close to random. A 5-day horizon is less noisy and fits how beginners actually hold stocks. A small universe keeps the data and stats clean.
**Alternatives:** Next-day (too noisy); all of NIFTY 50 (can be added later).

### D-002 · Primary user is a beginner retail investor
**Date:** 2026-10-22
**Decision:** Build for first-time Indian investors who are exposed to tips groups and finfluencers.
**Why:** It gives the clearest problem statement and makes trust and explainability the core of the product.
**Alternatives:** An informed hobbyist who wants a strategy-backtesting lab (a more crowded space, with a weaker AI-product story).

### D-001 · Positioning: "signals with receipts", not "accurate predictions"
**Date:** 2026-10-22
**Decision:** The differentiator is honesty about uncertain ML output (track record, calibration, abstaining), not prediction accuracy.
**Why:** Short-horizon price direction can't be predicted much better than chance with public data. Competing on accuracy can't be won and invites overclaiming.

### D-000 · Rebuild from the original notebook
**Date:** 2026-10-22
**Decision:** Remove the empty backend/frontend placeholders and keep the original assignment notebook in `research/` as project history.
**Why:** The earlier frontend/backend code was lost. The notebook has known methodology issues (see `research/README.md`), which the new ML pipeline fixes.
