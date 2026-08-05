# Tradescape — Trader Risk Dashboard

A dashboard that answers one question for a trader who just finished an evaluation:
**"Am I currently in danger of violating my account rules?"**

Built with React + Vite, Tailwind CSS v4, and Recharts.

---

## How to run the project

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview   # serve the built bundle locally
```

**Live version:** _add your deployed URL here (e.g. Vercel/Netlify) before submitting._
The fastest path: push this repo to GitHub, then import it at [vercel.com/new](https://vercel.com/new) — no config needed, Vite is auto-detected.

---

## What I built

A single-page dashboard with five sections, all driven by two data files
(`src/data/trades.js` holds the account rules and trade list — nothing else
is hardcoded):

1. **Account Risk Status** (the important part) — a status pill (Safe /
   Approaching Limit / At Risk) plus two gauges: drawdown used vs. the
   $10,000 limit, and today's realized loss used vs. the $5,000 daily limit.
   Each gauge shows the amount used, the amount remaining, and tick marks at
   the 60% and 90% thresholds that drive the color change.
2. **Account overview** — starting balance, current balance (derived),
   drawdown limit, daily loss limit.
3. **Trading performance** — total P&L, win rate, largest win/loss, winning
   and losing trade counts, all computed from the trade array.
4. **Equity curve** (my added feature — see below).
5. **Trade log** — each trade with its P&L and the running account balance
   after that trade.

### How the numbers are derived

Everything lives in `src/utils/calculations.js` as pure functions:

- **Current balance** = starting balance + sum of all trade P&L.
- **Win rate / largest win / largest loss / winning & losing trades** — filtered
  and reduced directly from the trade array.
- **Equity curve & peak equity** — I walk the trades in order, tracking a
  running balance and a running peak (the highest balance ever reached).
- **Current drawdown** = peak equity − current balance. This is the standard
  definition used by prop-trading/funded-account rules (drawdown is measured
  from your *peak*, not from your starting balance), so a trader who dips
  and then recovers to a new high is back to 0% drawdown — which is exactly
  what happens with the sample data.
- **Today's realized loss** = sum of the magnitude of losing trades only.
  I treated all five supplied trades as happening on the same day, since no
  timestamps were given.
- **Remaining drawdown / remaining daily loss** = limit − used, floored at 0.
- **Risk status** = worst of (drawdown used %, daily loss used %) against
  thresholds I chose: **under 60% → Safe, 60–89% → Approaching Limit, 90%+ →
  At Risk.** These thresholds are a product decision, not something the brief
  specified, so I've called them out here rather than burying them in code.

### Edge cases handled

- Division-by-zero guards on win rate, average win/loss if there are no
  trades or no wins/losses.
- Remaining drawdown/remaining daily loss are clamped at 0 (never shown as
  negative) even if a limit is breached.
- Empty trade list renders an explicit "no trades yet" state instead of a
  crash or blank table.
- Gauges cap visually at 100% width even if usage exceeds the limit.

---

## My additional feature: the Equity Curve

I added an **equity curve chart** showing account balance after each trade,
with a dashed reference line for the trader's **current drawdown floor**
(peak equity minus the $10,000 drawdown limit).

**Why this one:** the risk gauges answer "how close am I to a limit *right
now*," but they're a snapshot. The equity curve answers the follow-up
question every trader asks next: *"how did I get here, and where's the line
I can't cross?"* Seeing the balance line dip toward the red floor after a
loss (even a floor that's still $9,250 away) makes the abstract percentage
in the gauge feel concrete — it's the same information, but plotted against
the account's actual trajectory instead of just a number. It's also the
natural place to *notice* drawdown, since the floor moves up every time the
trader sets a new high — which is a real, and slightly non-obvious,
mechanic of drawdown-based account rules worth surfacing visually.

I considered "performance by asset" and "average win vs. loss" too (both
would've been quick, given the data already has a symbol/side per trade),
but they answer "how am I trading," not "am I safe," and the brief was clear
that risk awareness was the priority.

---

## Product questions

**1. What is drawdown in trading?**
Drawdown is the drop in an account's value from its highest point (peak
equity) to a subsequent low point, usually expressed as a dollar amount or
percentage. It measures how much the account has given back from its best
moment, not just whether the account is currently up or down overall.

**2. Why would a trader care about remaining drawdown rather than just their current P&L?**
Because most funded/evaluation accounts don't fail you for being
unprofitable overall — they fail you for how far you've fallen *from a
peak*. A trader can be up $3,250 overall and still be one bad trade away
from breaching their drawdown limit if they'd previously been up $5,000 and
given a lot of it back. P&L tells you where you stand; remaining drawdown
tells you how much room you have left to be wrong before the account is
gone — which is the number that actually governs position sizing and risk
decisions in the moment.

**3. If I had another day, what would I improve?**
- Add real trade timestamps so "today's loss" isn't an assumption, and
  support multi-day history (so drawdown and daily-loss reset correctly at
  the start of each trading day).
- Break the equity curve and gauges out with unit tests around the edge
  cases (breached limits, all-losing days, empty trade lists).
- Add a lightweight settings panel so the Safe/Approaching/At Risk
  thresholds aren't hardcoded — different account types have different risk
  tolerances.
- Add "performance by asset" as a second tab, since it's genuinely useful
  and the data already supports it — I just prioritized the risk-focused
  feature first.
- Persist state (localStorage or a real API) instead of static mock data, so
  the dashboard reflects a live trade blotter.

---

## Project structure

```
src/
  data/trades.js          # account rules + trade list (mock data, single source of truth)
  utils/calculations.js   # all derived metrics — pure functions, no UI
  components/
    Header.jsx
    Panel.jsx             # reusable section wrapper
    StatCard.jsx          # reusable stat tile
    RiskGauge.jsx         # reusable capacity bar (used for both drawdown + daily loss)
    RiskPanel.jsx         # risk status + gauges
    AccountSummary.jsx
    PerformanceStats.jsx
    EquityCurve.jsx       # added feature
    TradeLog.jsx
  App.jsx
```
