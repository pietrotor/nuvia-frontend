import type { SlotConflictEnum } from '../../../types'
import type { IAgendaSlotAnchor } from '../../AgendaCalendar/types'

export interface ISlotChoicePopoverProps {
  /** The stretch that was picked, already read as text in business time. */
  when: string
  /** Where the stretch sits on screen. Absent centres the choice on the viewport. */
  anchor?: IAgendaSlotAnchor
  /**
   * What already holds the stretch. Null leaves both choices open; anything else says so
   * and takes the appointment off the table, because blocking is still allowed.
   */
  conflict?: SlotConflictEnum | null
  onChooseAppointment: () => void
  onChooseBlock: () => void
  onClose: () => void
}
