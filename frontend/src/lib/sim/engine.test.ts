import { describe, expect, it } from 'vitest'
import fixture from '../../fixtures/sim-market.json'
import { charges } from './charges'
import { indexFundGame, simulate, toMarket, tradable, type Game, type Market, type SimMarket } from './engine'
import { firstDrawdown, marketEvents, COOLDOWN } from './events'
import { positions, salesInFalls, summarise } from './results'
import { dayOnOrAfter, newGame } from './scenarios'

/** A tiny market: A trades at 100 every day, FUND at 10, GOLD at 20, and B only lists on day 3. */
function tiny(dates = ['2026-01-28', '2026-01-29', '2026-01-30', '2026-02-02', '2026-02-03', '2026-02-04']): Market {
  const n = dates.length
  const flat = (v: number | null) => Array.from({ length: n }, () => v)
  return {
    dates, symbols: ['A', 'B', 'FUND', 'GOLD'], indexFund: 'FUND', goldFund: 'GOLD', index: flat(1000),
    open: { A: flat(100), B: [null, null, null, 50, 50, 50], FUND: flat(10), GOLD: flat(20) },
    close: { A: flat(100), B: [null, null, null, 50, null, 60], FUND: flat(10), GOLD: flat(20) },
    info: {}, demergers: [],
  }
}

const game = (over: Partial<Game> = {}): Game => ({ start: 0, end: 5, cash: 10_000, orders: [], ...over })

describe('simulate', () => {
  it('fills orders at the next open, in whole shares, with charges', () => {
    const r = simulate(tiny(), game({ orders: [{ day: 0, symbol: 'A', side: 'buy', amount: 5_000 }] }))
    expect(r.fills).toEqual([expect.objectContaining({ day: 1, symbol: 'A', side: 'buy', qty: 49, price: 100 })])
    expect(r.days[0].value).toBe(10_000) // nothing happens until the next morning
    expect(r.cash).toBeCloseTo(10_000 - 4_900 - charges('buy', 4_900).total, 2)
    expect(r.days.at(-1)!.value).toBeCloseTo(r.cash + 4_900, 2)
  })

  it('charges each kind of holding its own STT', () => {
    const r = simulate(tiny(), game({ orders: ['A', 'FUND', 'GOLD'].map((symbol) => ({ day: 0, symbol, side: 'buy' as const, amount: 3_000 })) }))
    expect(Object.fromEntries(r.fills.map((f) => [f.symbol, f.charges.stt]))).toEqual({ A: 2.9, FUND: 0, GOLD: 0 }) // 29 shares of A: 0.1% of ₹2,900
  })

  it('leaves the unadjusted December 2019 split days without a price', () => {
    // Yahoo showed NIFTYBEES at a tenth of its price on 19 and 20 Dec 2019; the API drops those days.
    const market = toMarket(fixture as SimMarket)
    const day = dayOnOrAfter(market, '2019-12-18')
    expect(market.close.NIFTYBEES.slice(day, day + 4)).toEqual([129.25, null, null, 129.93])
    const g: Game = { start: 0, end: day + 10, cash: 100_000, orders: [{ day, symbol: 'NIFTYBEES', side: 'buy', amount: 50_000 }] }
    expect(simulate(market, g).rejections).toEqual([expect.objectContaining({ reason: 'no-price' })])
    // And no fake "the market fell 90%" stop.
    expect(marketEvents(market, 0, day + 10)).toEqual([])
  })

  it('leaves gold out of a price file that has none yet', () => {
    const old = { ...(fixture as SimMarket), gold_fund: undefined as unknown as string }
    expect(toMarket(old).goldFund).toBe('')
    const empty = { ...(fixture as SimMarket), stocks: (fixture as SimMarket).stocks.map((s) => (s.symbol === 'GOLDBEES' ? { ...s, open: s.open.map(() => null), close: s.close.map(() => null) } : s)) }
    const m = toMarket(empty)
    expect(m.goldFund).toBe('')
    expect(m.symbols).not.toContain('GOLDBEES')
  })

  it('credits a demerged company to holders, valued before it lists and tradable once it does', () => {
    // P trades at 100, demerges on day 2 (P falls to 60, C is worth 40 until it lists on day 4).
    const m: Market = {
      dates: ['2025-10-10', '2025-10-13', '2025-10-14', '2025-10-15', '2025-10-16', '2025-10-17'],
      symbols: ['P', 'C', 'FUND'], indexFund: 'FUND', goldFund: '', index: Array(6).fill(1000),
      open: { P: [100, 100, 60, 60, 60, 60], C: [null, null, null, null, 45, 45], FUND: Array(6).fill(10) },
      close: { P: [100, 100, 60, 60, 60, 60], C: [null, null, 40, 40, 50, 50], FUND: Array(6).fill(10) },
      info: {}, demergers: [{ day: 2, parent: 'P', child: 'C', ratio: 1, costShare: 0.4 }],
    }
    const r = simulate(m, { start: 0, end: 5, cash: 10_000, orders: [
      { day: 0, symbol: 'P', side: 'buy', qty: 50 }, // fills day 1: credited
      { day: 1, symbol: 'P', side: 'buy', qty: 10 }, // fills on the record date: after the credit, so not credited
      { day: 2, symbol: 'C', side: 'sell', qty: 50 }, // C isn't trading yet
      { day: 3, symbol: 'C', side: 'sell', qty: 20 }, // fills at C's first open
    ] })
    expect(r.credits).toEqual([{ day: 2, parent: 'P', child: 'C', qty: 50, costShare: 0.4 }])
    expect(r.rejections).toEqual([expect.objectContaining({ reason: 'no-price', order: expect.objectContaining({ symbol: 'C', day: 2 }) })])
    expect(r.holdings).toEqual({ P: 60, C: 30 })
    // No fake loss on the record date: 50 × 100 before, 50 × 60 + 50 × 40 after (plus the day's cash moves).
    const [before, after] = [r.days[1], r.days[2]]
    expect(after.value - after.cash - 10 * 60).toBeCloseTo(before.value - before.cash, 2)
    expect(tradable(m, 'C', 2)).toBe(false)
    expect(tradable(m, 'C', 3)).toBe(true) // an order placed now fills at tomorrow's first open

    // The cost of the 50 parent shares is split 60/40, so neither holding shows a jump that didn't happen.
    const atRecord = positions(m, simulate(m, { start: 0, end: 5, cash: 10_000, orders: [{ day: 0, symbol: 'P', side: 'buy', qty: 50 }] }), 2)
    const p = atRecord.find((x) => x.symbol === 'P')!, c = atRecord.find((x) => x.symbol === 'C')!
    expect(p.gain).toBeCloseTo(c.gain, 6)
    expect(p.cost + c.cost).toBeCloseTo(50 * 100 + charges('buy', 5_000).total, 2)
  })

  it('buys a number of shares, or as many as the cash allows', () => {
    const r = simulate(tiny(), game({ orders: [{ day: 0, symbol: 'A', side: 'buy', qty: 30 }, { day: 1, symbol: 'A', side: 'buy', qty: 500 }] }))
    expect(r.fills.map((f) => f.qty)).toEqual([30, 69])
  })

  it('refuses what a real broker would', () => {
    const r = simulate(tiny(), game({
      orders: [
        { day: 1, symbol: 'B', side: 'buy', amount: 1_000 }, // B hasn't listed yet
        { day: 1, symbol: 'A', side: 'buy', amount: 50 }, // less than one share
        { day: 1, symbol: 'A', side: 'sell', qty: 5 }, // nothing held
        { day: 5, symbol: 'A', side: 'buy', amount: 1_000 }, // no next morning left
      ],
    }))
    expect(r.rejections.map((x) => x.reason).sort()).toEqual(['game-over', 'no-price', 'nothing-to-sell', 'too-small'])
    expect(r.fills).toEqual([])
  })

  it('sells before it buys on the same morning, so money can be switched', () => {
    const r = simulate(tiny(), game({
      cash: 10_100,
      orders: [
        { day: 0, symbol: 'A', side: 'buy', amount: 10_100 },
        { day: 2, symbol: 'B', side: 'buy', amount: 9_000 },
        { day: 2, symbol: 'A', side: 'sell', qty: 100 },
      ],
    }))
    expect(r.fills.map((f) => `${f.side} ${f.symbol}`)).toEqual(['buy A', 'sell A', 'buy B'])
  })

  it("values a stock that didn't trade at its last close", () => {
    const r = simulate(tiny(), game({ orders: [{ day: 2, symbol: 'B', side: 'buy', amount: 5_000 }] }))
    const [d3, d4, d5] = r.days.slice(3)
    expect(d4.value).toBe(d3.value) // B has no close on day 4
    expect(d5.value - d4.value).toBe(r.holdings.B * 10)
  })

  it('invests a monthly SIP in the index fund from the first day, then each new month', () => {
    const r = simulate(tiny(), game({ cash: 0, sip: { amount: 1_000 } }))
    expect(r.fills.map((f) => [f.day, f.symbol, f.sip])).toEqual([[0, 'FUND', true], [3, 'FUND', true]])
    expect(r.days.at(-1)!.invested).toBe(2_000)
    expect(summarise(r).trades).toBe(0)
    // Left alone, a SIP game and its index-fund comparison are the same thing.
    expect(simulate(tiny(), indexFundGame(tiny(), game({ cash: 0, sip: { amount: 1_000 } }))).days.at(-1)).toEqual(r.days.at(-1))
  })
})

describe('on real prices', () => {
  const market = toMarket(fixture as SimMarket)

  it('₹1 lakh left in the index fund through 2020 fell about a third, then ended up', () => {
    const g = newGame(market, 'crash', 100_000)
    const s = summarise(simulate(market, indexFundGame(market, g)))
    expect(s.worstFall).toBeLessThan(-0.3)
    expect(s.returnPct).toBeGreaterThan(0.1)
    expect(s.chargesPaid).toBeLessThan(20) // an ETF buy is cheap: stamp duty and fees only
  })

  it('stops the game in the March 2020 fall, and not again for a month', () => {
    const g = newGame(market, 'crash', 100_000)
    const events = marketEvents(market, g.start, g.end)
    expect(events.find((e) => e.kind === 'fall')?.day).toBeGreaterThanOrEqual(dayOnOrAfter(market, '2020-03-01'))
    events.slice(1).forEach((e, i) => expect(e.day - events[i].day).toBeGreaterThanOrEqual(COOLDOWN))
  })

  it('asks about your own fall once per fall, not again until a new high', () => {
    const g = newGame(market, 'crash', 100_000)
    const days = simulate(market, indexFundGame(market, g)).days
    const first = firstDrawdown(days, g.start, null)!
    expect(first.change).toBeLessThanOrEqual(-0.15)
    // Well past the quiet month, still in the same 2020 fall: no second prompt.
    expect(firstDrawdown(days, first.day + COOLDOWN, first.day, first.day)).toBeNull()
  })

  it('notices a sale in the fall, and what the fund did next', () => {
    const g = newGame(market, 'crash', 100_000)
    const panic = dayOnOrAfter(market, '2020-03-23')
    const r = simulate(market, { ...g, orders: [
      { day: g.start, symbol: market.indexFund, side: 'buy', amount: 100_000 },
      { day: panic, symbol: market.indexFund, side: 'sell', qty: 1_000_000 },
    ] })
    const [sale] = salesInFalls(market, r)
    expect(sale.marketFall).toBeLessThan(-0.2)
    expect(sale.fundAfter).toBeGreaterThan(0.05)
  })

  it("can't buy a stock before it listed", () => {
    const before = dayOnOrAfter(market, '2021-07-01')
    const r = simulate(market, { start: before, end: before + 30, cash: 50_000, orders: [{ day: before, symbol: 'ETERNAL', side: 'buy', amount: 10_000 }] })
    expect(r.rejections[0].reason).toBe('no-price')
  })

  it('has a flat scenario that really went nowhere', () => {
    const g = newGame(market, 'flat', 100_000)
    const fund = market.close[market.indexFund]
    expect(Math.abs(fund[g.end]! / fund[g.start]! - 1)).toBeLessThan(0.05)
  })

  it('picks the same mystery window from the same seed', () => {
    const a = newGame(market, 'mystery', 50_000, 42), b = newGame(market, 'mystery', 50_000, 42)
    expect(a).toEqual(b)
    expect(a.end - a.start).toBeGreaterThan(200)
  })
})
