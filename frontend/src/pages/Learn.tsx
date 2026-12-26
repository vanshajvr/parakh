import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { useModel } from '../api/client'
import { CandleDiagram } from '../components/CandleDiagram'
import { Disclosure } from '../components/Disclosure'
import { Book, Calendar, Chart, Check, Info, ReceiptIcon, Warning } from '../components/Icons'
import { LeanPill } from '../components/LeanPill'
import { Card } from '../components/States'
import { HitMeter, HitScale } from '../components/Viz'
import { count, pct, shortDate } from '../lib/format'
import { chosenSummary, ROUND_TRIP_COST, type SimulatedMetrics } from '../lib/metrics'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const MODEL_CARD_URL = 'https://github.com/vanshajvr/signalforge-live/blob/main/docs/model-card.md'

type Topic = { id: string; title: string; takeaway: string; Icon: typeof Info }

const TOPICS: Topic[] = [
  { id: 'index-fund', title: 'Why compare with an index fund?', takeaway: "It's the honest alternative to picking a stock.", Icon: Chart },
  { id: 'candles', title: 'How to read a candle', takeaway: 'Four prices of one day in one shape.', Icon: Calendar },
  { id: 'small-edge', title: 'Why our edge is small', takeaway: 'Barely better than a coin flip, and smaller than trading costs.', Icon: Warning },
  { id: 'reversals', title: 'Why calls can look backwards', takeaway: "Last week's laggards often recover a little.", Icon: Info },
  { id: 'honest', title: 'How we keep ourselves honest', takeaway: 'Locked before the open, never edited, all public.', Icon: Check },
  { id: 'not', title: 'What Parakh is not', takeaway: 'Not advice, not personal, not for trading.', Icon: Book },
  { id: 'model-card', title: 'The model card', takeaway: 'Version, data and test results.', Icon: ReceiptIcon },
]

/** How it works (D-051): the method as a picture, then one-line answers that open for detail. */
export function Learn() {
  useDocumentTitle('How it works')
  const { hash } = useLocation()
  const model = useModel().data
  const sim = model?.metrics as SimulatedMetrics | undefined
  const s = sim ? chosenSummary(sim) : undefined
  const n = model ? model.universe.length : 20

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
  }, [hash])

  const bodies: Record<string, ReactNode> = {
    'index-fund': (
      <p className="m-0">
        For most beginners the real choice isn't "will this stock go up?" but "is this stock better than just buying a NIFTY 50 index fund?".
        Measuring against the index also keeps calls fair: a whole-market rise or fall doesn't count as the model being right or wrong.
      </p>
    ),
    'candles': (
      <>
        <CandleDiagram />
        <p className="m-0">
          Green closed above its open, red below. A candle compares with <em>that day's</em> open, so a stock can rise on the day before and still
          show red. Hover or tap any day on Parakh's charts to read it. Candle patterns ("hammer", "doji") aren't used in the calls and haven't been tested here yet.
        </p>
      </>
    ),
    'small-edge': (
      <>
        {s && (
          <div className="flex flex-col gap-2 rounded-xl bg-page p-3.5">
            <HitMeter label={`All testing, ${s.period[0].slice(0, 4)}–${s.period[1].slice(0, 4)}`} value={s.hit_rate} detail={`${count(s.n_calls)} calls`} />
            <HitScale coinFlip="Coin flip 50%" />
          </div>
        )}
        <p className="m-0">
          Big companies are watched by thousands of professionals, so price patterns are mostly used up. On 2025–26 alone, kept unseen until the
          final test, the rule wasn't reliably better than a coin flip. Even at face value the edge is below trading costs (about {pct(ROUND_TRIP_COST, 2)} a
          round trip), so trading on the calls alone wouldn't be expected to make money.
        </p>
        <p className="m-0 text-[13px] text-muted">
          Neighbouring calls overlap, so there are fewer independent results than calls; and the stocks are today's NIFTY 50
          members (<Link to="/glossary#survivorship">survivorship bias</Link>).
        </p>
      </>
    ),
    'reversals': (
      <p className="m-0">
        Over a few days, stocks that ran up often cool off a little against the market, and fallers often recover a little. So a stock that fell
        more than the others last week can get a bullish lean. It's a tendency, right only a little more often than not.
      </p>
    ),
    'honest': (
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {[
          'Published after the close and before the next open, so no call sees its own outcome.',
          "Published calls can't be edited or deleted: the database blocks it.",
          'The live record and testing are always shown separately.',
          'Stocks where calls did worse than a coin flip are flagged on their calls.',
          'The rules for choosing the model were written down before testing.',
        ].map((line) => (
          <li key={line} className="flex gap-2"><Check size={16} strokeWidth={2.4} className="mt-0.5 shrink-0 text-ink" />{line}</li>
        ))}
        <li className="flex gap-2"><Check size={16} strokeWidth={2.4} className="mt-0.5 shrink-0 text-ink" /><span>Every call is in the <Link to="/record#ledger">public ledger</Link>, downloadable as a CSV.</span></li>
      </ul>
    ),
    'not': (
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {['Not investment advice, and not registered with SEBI.', "Not personalised: it doesn't know your goals or risk.", 'Not for intraday trading or futures and options.'].map((line) => (
          <li key={line} className="flex gap-2"><span aria-hidden="true" className="text-muted">—</span>{line}</li>
        ))}
      </ul>
    ),
    'model-card': model ? (
      <>
        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-muted">Version</dt><dd className="m-0 font-medium text-ink">{model.version}</dd>
          <dt className="text-muted">Trained on data up to</dt><dd className="m-0 font-medium text-ink">{shortDate(model.trained_through)}</dd>
          <dt className="text-muted">Looks ahead</dt><dd className="m-0 font-medium text-ink">{model.horizon_days} trading days</dd>
          {s && (
            <>
              <dt className="text-muted">Right in testing</dt><dd className="m-0 font-medium text-ink">{pct(s.hit_rate)} ({count(s.n_calls)} calls)</dd>
              <dt className="text-muted">Calibration error</dt><dd className="m-0 font-medium text-ink">{pct(s.ece)}</dd>
            </>
          )}
        </dl>
        <a href={MODEL_CARD_URL} className="self-start text-sm font-medium no-underline">Read the full model card →</a>
      </>
    ) : <p className="m-0">Loading the model details…</p>,
  }

  return (
    <div className="stagger flex flex-col gap-5 lg:gap-6">
      <section className="flex max-w-3xl flex-col gap-2 px-1">
        <h1 className="m-0 font-serif text-[30px] leading-tight font-semibold tracking-[-0.015em] lg:text-[40px]">How it works</h1>
        <p className="m-0 font-serif text-[15px] text-muted italic">
          Parakh (परख): to test something's true worth, the way a jeweller tests gold on a touchstone.
        </p>
      </section>

      <Card className="flex flex-col gap-4 p-5 lg:p-6">
        <span className="text-xs font-semibold tracking-wide text-muted uppercase">Every trading day, for {n} large companies</span>
        <p className="m-0 max-w-3xl font-serif text-[20px] leading-snug font-semibold lg:text-[24px]">
          Will this stock do better than a NIFTY 50 index fund over the next 5 trading days?
        </p>
        <Pipeline />
      </Card>

      <div className="grid gap-3 md:grid-cols-2 md:items-start lg:gap-4">
        {TOPICS.map(({ id, title, takeaway, Icon }) => (
          <Card className="scroll-mt-20 overflow-hidden" key={id}>
            <div id={id}>
              <Disclosure key={`${id}-${hash}`} defaultOpen={hash === `#${id}`} buttonClassName="min-h-16 px-4 py-3.5 lg:px-5"
                summary={
                  <span className="flex items-center gap-3.5">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-chip text-ink-2"><Icon size={19} /></span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <h2 className="m-0 text-[15px] font-semibold text-ink">{title}</h2>
                      <span className="text-[13px] leading-snug text-muted">{takeaway}</span>
                    </span>
                  </span>
                }>
                <div className="flex flex-col gap-3 px-4 pb-4 text-sm leading-relaxed text-ink-2 lg:px-5 lg:pb-5">{bodies[id]}</div>
              </Disclosure>
            </div>
          </Card>
        ))}
      </div>
      <Link to="/glossary" className="self-start px-1 text-sm font-medium no-underline">Glossary of terms →</Link>
    </div>
  )
}

/** How a call is made, as four steps (the #how anchor other pages link to). */
function Pipeline() {
  const step = (k: number, title: string, visual: ReactNode, caption: string) => (
    <li className="flex flex-col gap-2.5 rounded-xl bg-page p-3.5">
      <span className="flex items-center gap-2">
        <span className="inline-flex size-6 items-center justify-center rounded-full bg-brand text-xs font-semibold text-on-brand">{k}</span>
        <span className="text-sm font-semibold text-ink">{title}</span>
      </span>
      <span className="flex h-12 items-center">{visual}</span>
      <span className="text-xs leading-snug text-muted">{caption}</span>
    </li>
  )
  const bars = [-3.1, -1.6, -0.4, 0.3, 1.2, 2.8]
  return (
    <ol id="how" className="m-0 grid scroll-mt-24 list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {step(1, 'Prices', (
        <svg viewBox="0 0 120 40" className="h-10 w-full max-w-36" aria-hidden="true">
          <path d="M2 30 L14 26 L24 29 L36 18 L48 22 L60 12 L72 16 L84 9 L96 14 L108 6 L118 10" fill="none" stroke="var(--ink-2)" strokeWidth={2} strokeLinejoin="round" />
        </svg>
      ), 'Daily closes since 2016, from Yahoo Finance.')}
      {step(2, 'One measure', (
        <svg viewBox="0 0 120 40" className="h-10 w-full max-w-36" aria-hidden="true">
          <line x1={0} x2={120} y1={20} y2={20} stroke="var(--line-2)" strokeDasharray="2 3" />
          {bars.map((b, i) => {
            const h = (Math.abs(b) / 3.1) * 17
            return <rect key={b} x={6 + i * 19} y={b >= 0 ? 20 - h : 20} width={10} height={h} rx={2} fill={Math.abs(b) > 2 ? 'var(--ink)' : 'var(--line-2)'} />
          })}
        </svg>
      ), 'Each stock’s last week against the average of the 20.')}
      {step(3, 'A lean', (
        <span className="flex flex-wrap gap-1.5"><LeanPill lean="bullish" /><LeanPill lean="bearish" /></span>
      ), 'Furthest behind lean bullish, furthest ahead bearish. The rest: no call.')}
      {step(4, 'Scored', (
        <span className="flex items-center gap-1.5" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((d) => <span key={d} className="h-2 w-5 rounded-full bg-ink-2" />)}
          <Check size={20} strokeWidth={2.6} className="text-ink" />
        </span>
      ), 'After 5 trading days, against the NIFTY 50. Every result is public.')}
    </ol>
  )
}
