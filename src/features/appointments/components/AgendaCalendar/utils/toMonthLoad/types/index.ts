import type { AppointmentStatusEnum } from '../../../../../types'

export interface IAgendaDayLoadSegment {
  status: AppointmentStatusEnum
  count: number
}

export interface IAgendaDayLoad {
  total: number
  /** One entry per status present that day, in the order of the legend. */
  segments: IAgendaDayLoadSegment[]
}
