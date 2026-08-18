import type { IAppointment } from '@/features/appointments/types'
import type { IAppointmentRelation } from '@/features/appointments/utils/describeAppointmentRelation'
import type { IAppointmentHistoryCounts } from '@/features/appointments/utils/summarizeAppointmentHistory'

import type { IClient } from '../../../../../types'

export interface IClientSummarySectionProps {
  client: IClient
  appointments: IAppointment[]
  counts: IAppointmentHistoryCounts
  relation: IAppointmentRelation
  timeZone: string
  isLoading: boolean
  onSelectAppointment: (appointment: IAppointment) => void
}
