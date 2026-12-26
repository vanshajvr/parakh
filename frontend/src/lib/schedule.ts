/**
 * Calls usually appear by 16:30 IST (11:00 UTC) on weekdays: cron-job.org starts the daily job at
 * 16:20 IST (D-048), and GitHub's own schedule backs it up later in the evening.
 */
const PUBLISH_UTC_MINUTES = 11 * 60
/** How late calls can be before we assume no session happened that day (a holiday) and look ahead. */
const GRACE_MS = 6 * 60 * 60_000

const nextWeekday = (d: Date) => {
  const next = new Date(d)
  do next.setUTCDate(next.getUTCDate() + 1)
  while (next.getUTCDay() === 0 || next.getUTCDay() === 6)
  return next
}

const at = (day: Date) => ({ day: day.toISOString().slice(0, 10), at: new Date(day.getTime() + PUBLISH_UTC_MINUTES * 60_000) })

/** The next weekday after the latest calls' date, at publishing time. Market holidays aren't known here. */
export function nextPublish(asOf: string): { day: string; at: Date } {
  return at(nextWeekday(new Date(`${asOf}T00:00:00Z`)))
}

/**
 * When to expect the next calls. If the expected day passed hours ago with no calls, it was most
 * likely a market holiday, so the next weekday is shown instead of a "due" that never ends.
 */
export function upcomingPublish(asOf: string, now: Date): { day: string; at: Date } {
  let next = nextPublish(asOf)
  while (now.getTime() > next.at.getTime() + GRACE_MS) next = at(nextWeekday(new Date(`${next.day}T00:00:00Z`)))
  return next
}

/** Whole days, hours and minutes until `at`, rounded up to the minute; null once it has passed. */
export function timeUntil(at: Date, now: Date): { days: number; hours: number; minutes: number } | null {
  const left = Math.ceil((at.getTime() - now.getTime()) / 60_000)
  if (left <= 0) return null
  return { days: Math.floor(left / 1440), hours: Math.floor((left % 1440) / 60), minutes: left % 60 }
}
