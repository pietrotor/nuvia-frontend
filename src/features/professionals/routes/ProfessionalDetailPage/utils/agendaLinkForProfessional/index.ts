import { DateTime } from 'luxon'

import { AgendaViewEnum } from '@/features/appointments/types'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { resolveRoutePath } from '@/utils/resolveRoutePath'

interface IAgendaLinkInput {
  professionalId: string
  timeZone: string
  now?: DateTime
}

/**
 * The day of one professional on the agenda. The filters of the agenda live in the query
 * string precisely so a screen can be linked to, so the ficha hands over the same
 * parameters `useAgendaFilters` reads instead of duplicating any of its state.
 */
export const agendaLinkForProfessional = ({
  professionalId,
  timeZone,
  now = DateTime.now()
}: IAgendaLinkInput): string => {
  const params = new URLSearchParams({
    view: AgendaViewEnum.DAY,
    // The day of the business, which is the one the agenda paints.
    date: now.setZone(timeZone).toISODate() ?? '',
    professionalIds: professionalId
  })

  return `${resolveRoutePath(AppRoutesEnum.AGENDA)}?${params.toString()}`
}
