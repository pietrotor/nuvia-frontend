import { DateTime } from 'luxon'

import { AgendaViewEnum } from '../../types'

/** What "the next one" means depends on what is on screen. */
const STEP: Record<AgendaViewEnum, 'days' | 'weeks' | 'months'> = {
  [AgendaViewEnum.DAY]: 'days',
  [AgendaViewEnum.WEEK]: 'weeks',
  [AgendaViewEnum.MONTH]: 'months'
}

interface IShiftAgendaPeriodInput {
  date: Date
  view: AgendaViewEnum
  /** Negative goes back. */
  steps: number
}

/**
 * One step of whatever the view is showing. The arrows in the bar and the arrow keys are
 * the same movement, so they cannot be allowed to disagree on what a step is.
 */
export const shiftAgendaPeriod = ({
  date,
  view,
  steps
}: IShiftAgendaPeriodInput): Date =>
  DateTime.fromJSDate(date)
    .plus({ [STEP[view]]: steps })
    .toJSDate()
