import { CalendarDays, Check, Clock } from 'design-system-eduno'
import { DateTime } from 'luxon'

import { KeyFactsCard } from '@/components/KeyFactsCard'

import { PROFESSIONALS_COPY } from '../../../../constants'
import type { IProfessionalKeyFactsProps } from './types'

/**
 * What the owner checks before touching her agenda: is she in today and how loaded, what
 * is already booked, and how her closed appointments went.
 */
export const ProfessionalKeyFacts = ({
  isActive,
  todayShift,
  todayLoad,
  upcoming,
  counts,
  timeZone
}: IProfessionalKeyFactsProps) => {
  const copy = PROFESSIONALS_COPY.detail
  const [next] = upcoming
  const nextAt = next
    ? DateTime.fromISO(next.startsAt, { zone: timeZone }).setLocale('es')
    : null

  return (
    <KeyFactsCard
      facts={[
        {
          id: 'today',
          icon: Clock,
          tone: todayShift ? 'primary' : 'neutral',
          label: copy.facts.today,
          isEmpty: !todayShift,
          value: todayShift
            ? PROFESSIONALS_COPY.today.shift(todayShift.start, todayShift.end)
            : copy.todayOff,
          detail: !isActive
            ? copy.inactiveDetail
            : todayShift
              ? todayLoad === null
                ? null
                : copy.todayLoad(todayLoad)
              : copy.todayOffDetail
        },
        {
          id: 'upcoming',
          icon: CalendarDays,
          tone: upcoming.length > 0 ? 'primary' : 'neutral',
          label: copy.facts.upcoming,
          value: upcoming.length,
          detail: nextAt
            ? copy.nextAt(nextAt.toFormat('ccc d LLL · HH:mm'))
            : copy.nothingBooked
        },
        {
          id: 'attended',
          icon: Check,
          tone: counts.attended > 0 ? 'success' : 'neutral',
          label: copy.facts.attended,
          value: counts.attended,
          detail:
            counts.noShow > 0 ? copy.noShows(counts.noShow) : copy.noNoShows,
          isDetailAlert: counts.noShow > 0
        }
      ]}
    />
  )
}
