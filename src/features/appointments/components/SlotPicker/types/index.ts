import type { IProfessional } from '@/features/professionals'

export interface ISlotPickerProps {
  professionals: IProfessional[]
  professionalId: string
  /** Null until a service is chosen: without it there is no duration to fit. */
  serviceId: string | null
  /** Day being looked at, as a wall-clock Date. */
  date: Date
  timeZone: string
  /** Branch the hours are read from. Undefined lets the API resolve the only one. */
  branchId?: string
  /**
   * Length to fit into the day. When set, free slots are sized to it instead of
   * the service catalog.
   */
  durationMinutes?: number
  /** The chosen slot, as the UTC instant the API takes. */
  value: string | null
  onProfessionalChange: (professionalId: string) => void
  onDateChange: (date: Date) => void
  onChange: (startsAt: string) => void
}
