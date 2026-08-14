import type { IAgendaSlotAnchor } from '../../AgendaCalendar/types'

export interface ISlotChoicePopoverProps {
  /** The stretch that was picked, already read as text in business time. */
  when: string
  /** Where the stretch sits on screen. Absent centres the choice on the viewport. */
  anchor?: IAgendaSlotAnchor
  onChooseAppointment: () => void
  onChooseBlock: () => void
  onClose: () => void
}
