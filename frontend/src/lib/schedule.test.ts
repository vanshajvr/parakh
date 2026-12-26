import { describe, expect, it } from 'vitest'
import { nextPublish, timeUntil, upcomingPublish } from './schedule'

describe('nextPublish', () => {
  it('is the next weekday at 16:30 IST', () => {
    expect(nextPublish('2026-10-21')).toEqual({ day: '2026-10-22', at: new Date('2026-10-22T11:00:00Z') })
    // Friday's calls are followed by Monday's.
    expect(nextPublish('2026-10-23').day).toBe('2026-10-26')
  })
})

describe('upcomingPublish', () => {
  it('waits a few hours for late calls, then assumes a holiday and looks ahead', () => {
    // Thursday 24 Dec's calls; Friday 25 Dec was Christmas.
    expect(upcomingPublish('2026-12-24', new Date('2026-12-25T13:00:00Z')).day).toBe('2026-12-25') // 18:30 IST: still due
    expect(upcomingPublish('2026-12-24', new Date('2026-12-26T09:00:00Z'))).toEqual({ day: '2026-12-28', at: new Date('2026-12-28T11:00:00Z') })
  })
})

describe('timeUntil', () => {
  it('counts down in days, hours and minutes, then stops', () => {
    const at = new Date('2026-10-26T11:00:00Z')
    expect(timeUntil(at, new Date('2026-10-24T07:50:00Z'))).toEqual({ days: 2, hours: 3, minutes: 10 })
    expect(timeUntil(at, new Date('2026-10-26T10:59:30Z'))).toEqual({ days: 0, hours: 0, minutes: 1 })
    expect(timeUntil(at, new Date('2026-10-26T11:01:00Z'))).toBeNull()
  })
})
