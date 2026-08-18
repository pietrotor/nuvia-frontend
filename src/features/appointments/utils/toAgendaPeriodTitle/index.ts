import { DateTime } from 'luxon'

import { capitalize } from '@/utils/capitalize'

import { AgendaViewEnum } from '../../types'

interface IToAgendaPeriodTitleInput {
  date: Date
  view: AgendaViewEnum
  /** Short enough for a phone: the same period, said in fewer words. */
  isCompact?: boolean
}

/**
 * The period on screen, the way a person would say it out loud rather than as a machine
 * timestamp. It is the heading of the grid, the label of the control that changes it and
 * what a screen reader hears after every jump, so all three say exactly the same thing.
 */
export const toAgendaPeriodTitle = ({
  date,
  view,
  isCompact = false
}: IToAgendaPeriodTitleInput): string => {
  const current = DateTime.fromJSDate(date).setLocale('es')

  if (view === AgendaViewEnum.MONTH) {
    return capitalize(
      isCompact
        ? current.toFormat('LLL yyyy')
        : current.toFormat("LLLL 'de' yyyy")
    )
  }

  if (view === AgendaViewEnum.WEEK) {
    const start = current.startOf('week')
    const end = current.endOf('week')
    const isSameMonth = start.hasSame(end, 'month')

    if (isCompact) {
      return capitalize(
        isSameMonth
          ? `${start.day}–${end.day} ${start.toFormat('LLL')}`
          : `${start.toFormat('d LLL')} – ${end.toFormat('d LLL')}`
      )
    }

    return capitalize(
      isSameMonth
        ? `${start.day} – ${end.day} de ${start.toFormat("LLLL 'de' yyyy")}`
        : `${start.toFormat('d LLL')} – ${end.toFormat("d LLL 'de' yyyy")}`
    )
  }

  return capitalize(
    isCompact
      ? current.toFormat('ccc d LLL')
      : current.toFormat("cccc d 'de' LLLL")
  )
}
