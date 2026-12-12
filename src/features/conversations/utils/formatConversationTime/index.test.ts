import { DateTime } from 'luxon'
import { describe, expect, it } from 'vitest'

import { formatConversationTime } from '.'

const ZONE = 'America/La_Paz'
// 2026-12-06 12:00 in La Paz (UTC-4).
const NOW = DateTime.fromISO('2026-12-06T12:00:00', { zone: ZONE })

const at = (iso: string) =>
  DateTime.fromISO(iso, { zone: ZONE }).toUTC().toISO() as string

describe('formatConversationTime', () => {
  it('says "Ahora" within the first minute', () => {
    expect(formatConversationTime(at('2026-12-06T11:59:40'), ZONE, NOW)).toBe(
      'Ahora'
    )
  })

  it('counts minutes while the message is fresh', () => {
    expect(formatConversationTime(at('2026-12-06T11:35:00'), ZONE, NOW)).toBe(
      '25 min'
    )
  })

  it('shows the hour for earlier today', () => {
    expect(formatConversationTime(at('2026-12-06T08:05:00'), ZONE, NOW)).toBe(
      '08:05'
    )
  })

  it('shows "Ayer" for the previous day, even a few hours ago', () => {
    expect(formatConversationTime(at('2026-12-05T23:30:00'), ZONE, NOW)).toBe(
      'Ayer'
    )
  })

  it('shows the short weekday inside the last week', () => {
    expect(formatConversationTime(at('2026-12-02T10:00:00'), ZONE, NOW)).toMatch(
      /mié/i
    )
  })

  it('shows the date once it is older than a week', () => {
    expect(formatConversationTime(at('2026-11-20T10:00:00'), ZONE, NOW)).toMatch(
      /20 nov/i
    )
  })

  it('reads the day in the business zone, not in the device zone', () => {
    // 01:00 UTC on the 6th is still the 5th (21:00) in La Paz.
    expect(formatConversationTime('2026-12-06T01:00:00.000Z', ZONE, NOW)).toBe(
      'Ayer'
    )
  })
})
