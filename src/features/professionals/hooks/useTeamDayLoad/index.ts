import { DateTime } from 'luxon'
import { useMemo } from 'react'

import { OCCUPIED_STATUSES, useAppointments } from '@/features/appointments'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'

import { FRESH_FOR_MS } from './constants'
import type { IUseTeamDayLoadOptions } from './types'

/**
 * How busy today already is for each professional in the selected branch scope. It is one
 * request for the whole team — the same `GET /appointments` the agenda uses, for a single
 * day — so the roster can answer "¿quién tiene la tarde libre?" without opening a ficha.
 *
 * @returns Appointments today per professional id, or `null` while the day is unknown —
 * still loading, or a request that failed. A zero and an unknown are not the same thing
 * on a card, and a wrong "sin citas" is worse than no number at all.
 */
export const useTeamDayLoad = ({
  branchId,
  enabled = true
}: IUseTeamDayLoadOptions) => {
  const timeZone = useBusinessTimezone()
  // The day of the business, not of the browser: the API reads it in that zone too.
  const today = DateTime.now().setZone(timeZone).toISODate() ?? ''

  const { data } = useAppointments({
    params: {
      from: today,
      to: today,
      branchId: branchId ?? undefined,
      statuses: OCCUPIED_STATUSES
    },
    config: { enabled, staleTime: FRESH_FOR_MS }
  })

  return useMemo(() => {
    if (!data) return null

    const counts = new Map<string, number>()

    for (const appointment of data) {
      const { id } = appointment.professional
      counts.set(id, (counts.get(id) ?? 0) + 1)
    }

    return counts
  }, [data])
}
