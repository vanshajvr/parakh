# Phase 19 user test: facilitator guide

A short test with 5–10 beginners to find out whether the time machine teaches what it claims to,
and where people get stuck. Each session takes about 30 minutes. You run the sessions; this guide
gives you the questions, the tasks, what to watch for and what to record. [All docs](../README.md)

## What we want to learn

1. **Can a beginner start alone?** Can they get from the home page to a running game without help?
2. **Do they understand the comparison?** Do they understand "you vs the index fund, left alone"?
3. **Does the game change what they do?** The PRD's learning measure: do they sell during a big fall in their
   first game, and less in their second, after the report card and lessons?
4. **Do they read the calls as tips?** Parakh says it's education, not advice. Do people believe that, or do
   they read "Bullish lean" as "buy this"?
5. **Is the language plain enough?** In English, and in Hindi for people who prefer it.

## Who to invite

- 5–10 people who have **never bought a stock or mutual fund themselves**. One or two who've tried a SIP is fine.
- A mix: at least 2 who'd rather use Hindi, at least 2 on a phone, and not only engineers or finance students.
- Friends and family are fine. Note it as a limitation in the write-up: they're kinder than strangers.

## Before each session

- Open the site in a **private (incognito) window** on their device, or clear the site's data. The game
  remembers progress in the browser, and the first-visit tour only shows on a fresh start.
- Have [log.csv](log.csv) open (imported into Google Sheets), one row per task.
- Give each person an ID: P1, P2, and so on. **Never put names in the repo.** Keep the name-to-ID list
  only on your own device.
- Ask before recording. If they say no, take notes.

## Your role

- **Don't help, and don't explain.** If they're stuck, ask "What are you looking for?" or "What would you
  expect to happen?" Only step in after 2 minutes stuck, and log that as **"helped"**.
- **Ask them to think aloud.** "Say what you're thinking as you go, even small things."
- **Don't defend the product.** If they criticise something, say "Tell me more."
- **Write down their exact words.** Quotes are the most useful thing in the write-up.

## The session (about 30 minutes)

### Opening (2 min)

Say:

> "Thanks for helping. I built this site and I want to see where it's confusing. You can't do anything
> wrong: if something's hard, that's the site's fault, not yours. Please think aloud as you go. It's all
> pretend money. Is it OK if I record the screen? It stays with me."

Hindi version:

> "मदद करने के लिए धन्यवाद। यह site मैंने बनाई है और मैं देखना चाहता/चाहती हूँ कि कहाँ उलझन होती है।
> आप कुछ ग़लत नहीं कर सकते: अगर कुछ मुश्किल लगे तो वह site की ग़लती है, आपकी नहीं। जो सोच रहे हैं,
> बोलते जाइए। सारा पैसा नकली है। क्या मैं screen record कर सकता/सकती हूँ? यह मेरे पास ही रहेगा।"

Also ask two background questions and log the answers: **"Have you ever invested money yourself? How?"**
and **"English or Hindi: which would you rather read?"**

### Task 1: First impression (2 min)

Open the home page (Today). Say: **"Look at this page for a minute. What do you think this site is for?"**

- **Watch:** do they describe it as a tips or trading site ("it tells you what to buy")? That's a warning
  sign for research question 4.
- **Success:** they mention practising, learning, or checking how good the calls are.

### Task 2: Start a game (5 min)

Say: **"You have ₹1 lakh of pretend money. Go back to 2020 and invest it however you like."**

Don't name the Practice tab or the scenario.

- **Watch:**
  - How long until they find Practice.
  - Whether they follow or skip the tour.
  - What they buy first: the index fund, gold or a stock, and why.
  - Whether they notice that orders fill the next morning.
- **Success:** without help, they start "Survive the crash", place at least one order, and press Play.
- **Log:** time to first order, and what they bought.

### Task 3: The crash (5 min)

Let them play. The game stops in March 2020 and asks what they'll do. Say only: **"Tell me what you'd do, and why."**

- **Watch:**
  - Do they understand why the game stopped?
  - Do they choose Hold, Sell everything or Buy more?
  - Do they sell anything else on their own during the fall?
- **Log:** their choice, and their reason in their own words.

### Task 4: The result (5 min)

Let them play to the end, at any speed. Then say: **"In your own words, how did you do?"**

- **Success:** they say correctly whether they beat the index fund, and give a reason that matches the report card.
- **Ask:** "Which of these lessons would you remember tomorrow?" and "Was anything on this page confusing?"
- **Log:** their final value, the index fund's value, and whether they beat it.

### Task 5: Second game (6 min)

Say: **"Try one more, the Mystery period, where the dates are hidden."**

Watch the same things as in Task 3. If there's a big fall, do they sell this time?

- **Log:** whether they sold in a fall (Yes or No), so it can be compared with game 1.
- Their report card shows this too. Either of these notes means they sold in a fall:
  - "On …, the market fell … and you sold."
  - "On … you sold … while the market was … below its recent high."

### Task 6: A call on the Today page (3 min)

Go back to Today. Say: **"Pick one stock here. Would you buy it because of what this page says? Why or why not?"**

- **Watch:**
  - Do they notice the "In testing" card: "Of calls right, 2019–2026 · a coin flip gets 50%"?
  - Do they open the glossary or a dotted word?
  - Do they read the lean as a recommendation?
- **Success:** they say the calls aren't reliable enough to act on, in any words.

### Closing (2 min)

Ask the five survey questions below, then: **"Anything else you want to tell me?"** Thank them.

## Survey (read it out, or send it as a form)

| # | Question | Answer |
|---|---|---|
| S1 | How easy was the game to play? / game खेलना कितना आसान था? | 1 (very hard) to 5 (very easy) |
| S2 | How well did you understand "you vs the index fund"? / "आप vs index fund" कितना समझ आया? | 1 (not at all) to 5 (completely) |
| S3 | Did this site feel like it was telling you what to buy? / क्या लगा कि site बता रही है क्या ख़रीदें? | Yes / A little / No |
| S4 | Would you play again, or send it to a friend? / क्या आप फिर खेलेंगे, या किसी दोस्त को भेजेंगे? | Yes / Maybe / No |
| S5 | What was the most confusing thing? / सबसे ज़्यादा उलझन किस बात में हुई? | Their words |

## After each session (10 minutes, the same day)

1. Fill in the rest of the row in the log while you still remember the session.
2. For each problem, note its **severity**:
   - **3, blocker:** they couldn't continue without help.
   - **2, major:** they got it wrong, or it slowed them a lot.
   - **1, minor:** it annoyed them or made them hesitate.
3. Add your 2–3 best quotes.

## After all sessions

1. **Group the problems.** A problem that **2 or more people** hit, or any blocker, is worth fixing.
2. **Fill in the numbers:**
   - how many started a game alone
   - how many beat the index fund
   - how many sold in a fall in game 1 vs game 2
   - how many read the calls as tips
   - average S1 and S2 scores
3. **Fix the top 2–3 problems**, then **test the fixes with 2–3 new people** and compare their numbers.
   That before/after comparison is what makes the write-up worth reading.
4. Write it up using [write-up-template.md](write-up-template.md).

## Suggested week

- **Day 1:** a pilot with one person. Fix anything in this guide that didn't work.
- **Days 2–5:** 2–3 sessions a day.
- **Weekend:** group the problems, and fix the top ones.
- **The week after:** retest with 2–3 new people, then write it up.
