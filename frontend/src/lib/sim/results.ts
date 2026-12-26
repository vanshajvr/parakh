import { lastClose, type Day, type Market, type Result } from './engine'

export type Summary = {
  value: number
  invested: number
  gain: number
  /** Gain over money put in. */
  returnPct: number
  /** The deepest fall from a peak, with SIP instalments taken out so new money doesn't hide it. */
  worstFall: number
  trades: number
  chargesPaid: number
}

/** Growth of ₹1 kept invested the whole time: each day's change with that day's new money left out. */
export function growth(days: Day[]): number[] {
  const out = [1]
  for (let i = 1; i < days.length; i++) {
    const before = days[i - 1].value
    out.push(before > 0 ? out[i - 1] * ((days[i].value - days[i].added) / before) : out[i - 1])
  }
  return out
}

export function worstFall(days: Day[]): number {
  let peak = -Infinity, worst = 0
  for (const g of growth(days)) {
    peak = Math.max(peak, g)
    worst = Math.min(worst, g / peak - 1)
  }
  return worst
}

export function summarise(result: Result): Summary {
  const last = result.days.at(-1)
  const value = last?.value ?? 0, invested = last?.invested ?? 0
  return {
    value,
    invested,
    gain: value - invested,
    returnPct: invested > 0 ? value / invested - 1 : 0,
    worstFall: worstFall(result.days),
    trades: result.fills.filter((f) => !f.sip).length,
    chargesPaid: result.chargesPaid,
  }
}

const FALL = -0.1
const LOOKBACK = 60
const AFTER = 20

export type FallSale = {
  day: number
  symbol: string
  /** How far the NIFTY 50 was below its 60-day high when you sold. */
  marketFall: number
  /** What the index fund did over the next 20 trading days. */
  fundAfter: number | null
}

/**
 * Sales made while the market was down 10% or more from its recent high, and what the index
 * fund did next. Selling in a fall is the most common, and most costly, beginner mistake.
 */
export function salesInFalls(market: Market, result: Result): FallSale[] {
  const fund = market.close[market.indexFund]
  return result.fills
    .filter((f) => f.side === 'sell')
    .flatMap((f) => {
      const window = market.index.slice(Math.max(0, f.day - LOOKBACK), f.day + 1).filter((v): v is number => v != null)
      const now = market.index[f.day]
      if (now == null || window.length === 0) return []
      const fall = now / Math.max(...window) - 1
      if (fall > FALL) return []
      const later = fund[Math.min(f.day + AFTER, market.dates.length - 1)], then = fund[f.day]
      return [{ day: f.day, symbol: f.symbol, marketFall: fall, fundAfter: later != null && then != null ? later / then - 1 : null }]
    })
}

export type Position = { symbol: string; qty: number; value: number; cost: number; gain: number }

/** What you hold at a day's close, with what it cost (charges included) and the gain since. */
export function positions(market: Market, result: Result, day: number): Position[] {
  const cost: Record<string, number> = {}, qty: Record<string, number> = {}
  // A demerger credit comes before that morning's fills, as in the engine.
  type Step = { day: number; credit?: Result['credits'][number]; fill?: Result['fills'][number] }
  const steps: Step[] = [...(result.credits ?? []).map((credit) => ({ day: credit.day, credit })), ...result.fills.map((fill) => ({ day: fill.day, fill }))]
  steps.sort((x, y) => x.day - y.day || (x.credit ? -1 : 0) - (y.credit ? -1 : 0))
  for (const { credit: c, fill: f } of steps) {
    if (c) {
      // Part of what the parent cost now belongs to the new shares, so neither looks like a sudden loss or a free gain.
      const moved = (cost[c.parent] ?? 0) * c.costShare
      cost[c.parent] -= moved
      cost[c.child] = (cost[c.child] ?? 0) + moved
      qty[c.child] = (qty[c.child] ?? 0) + c.qty
      continue
    }
    if (!f) continue
    if (f.side === 'buy') {
      cost[f.symbol] = (cost[f.symbol] ?? 0) + f.value + f.charges.total
      qty[f.symbol] = (qty[f.symbol] ?? 0) + f.qty
    } else {
      // A sale takes its share of the cost with it, so the rest keeps its average price.
      cost[f.symbol] -= (cost[f.symbol] / qty[f.symbol]) * f.qty
      qty[f.symbol] -= f.qty
    }
  }
  return Object.entries(result.holdings)
    .map(([symbol, q]) => {
      const value = q * (lastClose(market, symbol, day) ?? 0)
      return { symbol, qty: q, value, cost: cost[symbol], gain: value / cost[symbol] - 1 }
    })
    .sort((a, b) => b.value - a.value)
}
