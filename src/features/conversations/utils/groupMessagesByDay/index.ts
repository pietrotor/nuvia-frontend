import { DateTime } from 'luxon'

import { CONVERSATIONS_COPY } from '../../constants'
import type { IConversationMessage } from '../../types'

export interface IMessageDayGroup {
  /** `yyyy-MM-dd` in the business zone. Stable across polls, so it is the React key. */
  key: string
  label: string
  messages: IConversationMessage[]
}

const LOCALE = 'es'

const labelFor = (day: DateTime, today: DateTime): string => {
  const diff = Math.round(today.diff(day, 'days').days)
  if (diff === 0) return CONVERSATIONS_COPY.today
  if (diff === 1) return CONVERSATIONS_COPY.yesterday
  return day.toFormat(
    day.year === today.year ? "cccc d 'de' MMMM" : "cccc d 'de' MMMM yyyy"
  )
}

/**
 * Splits a chronological thread at midnight of the business zone so each stretch gets
 * one separator ("Hoy", "Ayer", "lunes 3 de agosto") instead of a date on every bubble.
 */
export const groupMessagesByDay = (
  messages: IConversationMessage[],
  timeZone: string,
  now: DateTime = DateTime.now()
): IMessageDayGroup[] => {
  const today = now.setZone(timeZone).setLocale(LOCALE).startOf('day')
  const groups: IMessageDayGroup[] = []

  for (const message of messages) {
    const day = DateTime.fromISO(message.occurredAt, { zone: timeZone })
      .setLocale(LOCALE)
      .startOf('day')
    const key = day.toFormat('yyyy-MM-dd')
    const last = groups[groups.length - 1]

    if (last?.key === key) {
      last.messages.push(message)
    } else {
      groups.push({ key, label: labelFor(day, today), messages: [message] })
    }
  }

  return groups
}
