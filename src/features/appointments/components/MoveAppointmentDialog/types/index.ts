import type { IAppointmentMoveSummary } from '../../../utils/toAppointmentMoveSummary'

export interface IMoveAppointmentDialogProps {
  /** What the drop changed, and null while nothing is waiting to be confirmed. */
  summary: IAppointmentMoveSummary | null
  isPending: boolean
  onConfirm: () => void
  onClose: () => void
}
