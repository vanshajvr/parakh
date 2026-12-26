/**
 * Small visuals that stand in for sentences (decision D-051). Neutral ink throughout: blue and
 * orange stay reserved for bullish and bearish leans, and every mark has a text equivalent.
 */

const pctLabel = (v: number) => `${(v * 100).toFixed(1)}%`

/**
 * A hit rate on a 40–60% track with a coin-flip tick at 50%. `low`–`high` draws the range the
 * true rate probably sits in. The zoomed scale is labelled at both ends, so it stays honest.
 */
export function HitMeter({ value, low, high, label, detail, strong = false }: {
  value: number | null | undefined
  low?: number | null
  high?: number | null
  label: string
  detail?: string
  strong?: boolean
}) {
  const lo = 0.4, hi = 0.6
  const at = (v: number) => `${Math.min(100, Math.max(0, ((v - lo) / (hi - lo)) * 100))}%`
  const has = value != null
  const range = low != null && high != null
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3 text-[13px]">
        <span className="min-w-0 truncate text-ink-2">{label}</span>
        <span className="shrink-0 tabular-nums">
          <strong className={`font-semibold text-ink ${strong ? 'text-base' : ''}`}>{has ? pctLabel(value) : '—'}</strong>
          {detail && <span className="text-muted"> · {detail}</span>}
        </span>
      </div>
      <div className="relative h-2.5" role="img"
        aria-label={has ? `${label}: ${pctLabel(value)}${range ? `, likely ${pctLabel(low)} to ${pctLabel(high)}` : ''}. A coin flip gets 50%.` : `${label}: no result yet`}>
        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-chip" />
        {range && (
          <span className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-line-2"
            style={{ left: at(low), width: `calc(${at(high)} - ${at(low)})` }} />
        )}
        <span className="absolute top-1/2 h-4 w-px -translate-y-1/2 bg-muted" style={{ left: '50%' }} />
        {has && <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink ring-2 ring-surface" style={{ left: at(value) }} />}
      </div>
    </div>
  )
}

/** The scale under a stack of HitMeters, said once. */
export function HitScale({ coinFlip }: { coinFlip: string }) {
  return (
    <div className="relative h-4 text-[11px] text-muted" aria-hidden="true">
      <span className="absolute left-0">40%</span>
      <span className="absolute left-1/2 -translate-x-1/2">{coinFlip}</span>
      <span className="absolute right-0">60%</span>
    </div>
  )
}

/** Parts of a whole as one bar, e.g. bullish / bearish / no call. */
export function SplitBar({ parts, label }: { parts: { n: number; className: string }[]; label: string }) {
  const total = parts.reduce((a, p) => a + p.n, 0) || 1
  return (
    <span className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full" role="img" aria-label={label}>
      {parts.filter((p) => p.n > 0).map((p, i) => (
        <span key={i} className={`grow-x h-full first:rounded-l-full last:rounded-r-full ${p.className}`} style={{ width: `${(p.n / total) * 100}%` }} />
      ))}
    </span>
  )
}

/** A filled share of a track, e.g. scored out of published. */
export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <span className="block h-2 w-full overflow-hidden rounded-full bg-chip" role="img" aria-label={label}>
      <span className="grow-x block h-full rounded-full bg-ink-2" style={{ width: `${Math.min(1, Math.max(0, value)) * 100}%` }} />
    </span>
  )
}

/**
 * Ahead of or behind the index, as a bar growing right or left from a centre line. `extent` is
 * the value that fills one side, so a column of these shares one scale.
 */
export function GapBar({ value, extent, label, width = 'w-24' }: { value: number; extent: number; label: string; width?: string }) {
  const share = Math.min(1, Math.abs(value) / (extent || 1)) * 50
  const ahead = value >= 0
  return (
    <span className={`relative block h-2 shrink-0 rounded-full bg-chip ${width}`} role="img" aria-label={label}>
      <span className="absolute top-1/2 left-1/2 h-3.5 w-px -translate-y-1/2 bg-muted" />
      <span className={`absolute top-0 h-full bg-ink-2 ${ahead ? 'rounded-r-full' : 'rounded-l-full'}`}
        style={ahead ? { left: '50%', width: `${share}%` } : { right: '50%', width: `${share}%` }} />
    </span>
  )
}
