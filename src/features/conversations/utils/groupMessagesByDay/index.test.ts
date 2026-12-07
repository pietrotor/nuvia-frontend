import { DateTime } from 'luxon'
import { describe, expect, it } from 'vitest'

import type { IConversationMessage } from '../../types'

import { groupMessagesByDay } from '.'

const ZONE = 'America/La_Paz'
const NOW = DateTime.fromISO('2026-12-06T12:00:00', { zone: ZONE })

const message = (id: string, occurredAt: string): IConversationMessage => ({
  id,
  providerMessageId: `p-${id}`,
  inReplyToProviderMessageId: null,
  quotedKind: null,
  quotedContent: null,
  direction: 'inbound',
  kind: 'text',
  content: id,
  occurredAt
})

describe('groupMessagesByDay', () => {
  it('returns no groups for an empty thread', () => {
    expect(groupMessagesByDay([], ZONE, NOW)).toEqual([])
  })

  it('keeps messages of the same business day together', () => {
    const groups = groupMessagesByDay(
      [
        message('a', '2026-12-06T13:00:00.000Z'),
        message('b', '2026-12-06T15:00:00.000Z')
      ],
      ZONE,
      NOW
    )

    expect(groups).toHaveLength(1)
    expect(groups[0].label).toBe('Hoy')
    expect(groups[0].messages.map(item => item.id)).toEqual(['a', 'b'])
  })

  it('splits at midnight of the business zone and labels the previous day', () => {
    const groups = groupMessagesByDay(
      [
        // 23:30 on the 5th in La Paz, already the 6th in UTC.
        message('late', '2026-12-06T03:30:00.000Z'),
        message('morning', '2026-12-06T12:00:00.000Z')
      ],
      ZONE,
      NOW
    )

    expect(groups.map(group => group.label)).toEqual(['Ayer', 'Hoy'])
  })

  it('writes the full date for older days', () => {
    const [group] = groupMessagesByDay(
      [message('old', '2026-11-02T15:00:00.000Z')],
      ZONE,
      NOW
    )

    expect(group.label).toMatch(/2 de noviembre/i)
  })
})
