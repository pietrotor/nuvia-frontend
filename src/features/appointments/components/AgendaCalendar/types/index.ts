import type { IBranchProfessional } from '@/features/branches'
import type { IService } from '@/features/services'

import type {
  AgendaViewEnum,
  IAppointment,
  IScheduleBlock
} from '../../../types'
import type { IProfessionalPreview } from '../utils/toProfessionalPreview'

export enum AgendaEntryKindEnum {
  APPOINTMENT = 'appointment',
  BLOCK = 'block',
  /** The stretch being picked right now. Drawn by the grid, never saved. */
  SELECTION = 'selection'
}

/**
 * What the grid draws. Times are wall clock in the business timezone, so the calendar
 * itself never converts anything.
 */
export interface IAgendaEntry {
  id: string
  title: string
  start: Date
  end: Date
  kind: AgendaEntryKindEnum
  /** Professional column the entry belongs to in the day view. */
  resourceId: string
  appointment?: IAppointment
  block?: IScheduleBlock
}

/**
 * A column of the day view: the professional it belongs to plus the snapshot its header
 * shows. The snapshot travels with the resource, and not in the props of the header, so
 * that a new day does not change the header component itself — which the grid would read
 * as a different component and remount, throwing away every avatar on screen.
 */
export interface IAgendaResource extends IBranchProfessional {
  preview: IProfessionalPreview
  /**
   * What the column header calls the professional: as much of the name as a column that
   * narrow can show without cutting it. The whole name stays in `name`.
   */
  columnLabel: string
  /**
   * True while an appointment is being dragged and this column cannot take it, because
   * the professional does not perform its service.
   */
  isBlocked: boolean
}

/**
 * An appointment dragged to a new place on the grid, already in domain terms: the caller
 * never sees the event object of the calendar library.
 */
export interface IAgendaMove {
  appointment: IAppointment
  /** Wall clock in the business timezone, like everything else the grid hands back. */
  start: Date
  end: Date
  /** May differ from the current one: dragging across columns hands over the client. */
  professionalId: string
}

/** An appointment dropped on somebody who does not perform its service. */
export interface IAgendaBlockedMove {
  appointment: IAppointment
  professionalId: string
}

/**
 * Where a picked stretch sits on screen, in viewport coordinates, so a choice can be asked
 * next to it instead of over it. A tap has no size, so width and height may be zero.
 */
export interface IAgendaSlotAnchor {
  top: number
  left: number
  width: number
  height: number
}

/** An empty stretch of the grid the receptionist picked, to book or to block. */
export interface IAgendaSlotSelection {
  /** Wall clock in the business timezone, like everything else the grid hands back. */
  start: Date
  end: Date
  /** The column that was clicked. Absent outside the day view, which has no columns. */
  professionalId?: string
  /** Absent when the grid could not tell where the selection was drawn. */
  anchor?: IAgendaSlotAnchor
}

export interface IAgendaCalendarProps {
  appointments: IAppointment[]
  /**
   * Appointments for the visible columns without status filters that would skew the
   * professional preview. Service focus dims cards on the grid but does not hide them
   * from these counts.
   */
  overviewAppointments?: IAppointment[]
  /** Active services used by the professional preview chips. */
  services?: IService[]
  /**
   * Service focus on the agenda: appointments outside this set stay visible but dimmed.
   * Empty means no focus.
   */
  focusServiceIds?: string[]
  /** With their shift at this branch: the grid shades the hours nobody works. */
  professionals: IBranchProfessional[]
  blocks: IScheduleBlock[]
  /** IANA zone the hours are rendered in. */
  timeZone: string
  /** Day being looked at, as a wall-clock Date. */
  date: Date
  view: AgendaViewEnum
  isLoading?: boolean
  onDateChange: (date: Date) => void
  onViewChange: (view: AgendaViewEnum) => void
  /**
   * A day was picked to be looked at on its own, from the header of the week or from a
   * cell of the month. Absent leaves both views without a way into a single day.
   */
  onOpenDay?: (date: Date) => void
  onSelectAppointment: (appointment: IAppointment) => void
  /** Block clicked on the grid. Absent leaves blocks unclickable. */
  onSelectBlock?: (block: IScheduleBlock) => void
  /** Empty slot picked in the grid. Enables booking from the calendar. */
  onSelectSlot?: (slot: IAgendaSlotSelection) => void
  /**
   * The stretch being decided on right now, drawn on the grid so the choice on screen has
   * something to point at. Null while nothing is being picked.
   */
  selection?: IAgendaSlotSelection | null
  /** Appointment dropped somewhere else. Absent leaves every card fixed. */
  onMove?: (move: IAgendaMove) => void
  /**
   * Appointment dropped on a column that cannot take it. The move is not attempted; the
   * caller only has to say why.
   */
  onMoveBlocked?: (blocked: IAgendaBlockedMove) => void
  /** Filters the day view to one professional from the column preview. */
  onProfessionalSelect?: (professionalId: string) => void
  /** Desktop column reorder from the resource header grip. */
  onProfessionalReorder?: (activeId: string, overId: string) => void
}
