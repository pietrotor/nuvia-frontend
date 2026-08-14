import type { IProfessional } from '@/features/professionals'

export interface IScheduleBlockFormDrawerProps {
  professionals: IProfessional[]
  timeZone: string
  /** The stretch picked on the grid, as wall-clock Dates. */
  origin: { start: Date; end: Date; professionalId?: string }
  onClose: () => void
}
