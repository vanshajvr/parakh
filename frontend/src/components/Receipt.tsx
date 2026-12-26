import type { Signal } from '../api/client'
import { useI18n } from '../i18n'
import { stockCaveat } from '../lib/calls'
import { count } from '../lib/format'
import { HitMeter, HitScale } from './Viz'

const span = (from?: number | null, to?: number | null) => (from && to ? `${from}–${String(to).slice(-2)}` : null)

/**
 * A call's receipt as meters instead of sentences (D-051): how calls like it did in all testing,
 * in the unseen final years, and on this stock, each against a coin flip.
 */
export function Receipt({ signal }: { signal: Signal }) {
  const { m } = useI18n()
  const r = signal.receipt
  const t = m.call.meter
  const holdout = span(r.holdout_from, r.holdout_to)
  if (r.band_hit_rate == null) return null
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-xs font-semibold tracking-wide text-muted uppercase">{t.title}</span>
      <HitMeter label={t.all(span(r.tested_from, r.tested_to))} value={r.band_hit_rate} detail={t.calls(count(r.band_n_calls))} />
      {r.holdout_hit_rate != null && holdout && (
        <HitMeter label={t.holdout(holdout)} value={r.holdout_hit_rate} detail={t.calls(count(r.holdout_n_calls ?? 0))} />
      )}
      {r.stock_hit_rate != null && (
        <HitMeter label={t.stock(signal.symbol)} value={r.stock_hit_rate} low={r.stock_hit_low} high={r.stock_hit_high} detail={t.calls(count(r.stock_n_calls))} />
      )}
      <HitScale coinFlip={t.coinFlip} />
      {r.stock_below_coin_flip && <p className="m-0 text-[13px] leading-snug text-ink-2">{stockCaveat(r, m)}</p>}
    </div>
  )
}
