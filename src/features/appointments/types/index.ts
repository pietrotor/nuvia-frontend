import type { IMoney } from '@/types'

export enum AgendaViewEnum {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month'
}

export enum AppointmentStatusEnum {
  PENDING_DEPOSIT = 'pending_deposit',
  CONFIRMED = 'confirmed',
  ATTENDED = 'attended',
  NO_SHOW = 'no_show',
  CANCELLED = 'cancelled',
  RELEASED = 'released'
}

/**
 * The two views that are not a single status. `ACTIVE` is the default because a cancelled
 * or released slot is a freed hour, not an appointment, and leaving them in the grid
 * makes a busy day unreadable.
 */
export enum AgendaStatusFilterEnum {
  ACTIVE = 'active',
  ALL = 'all'
}

export type TAgendaStatusFilter = AgendaStatusFilterEnum | AppointmentStatusEnum

/** Everything the panel can do to an appointment that already exists. */
export enum AppointmentActionEnum {
  RESCHEDULE = 'reschedule',
  ATTEND = 'attend',
  NO_SHOW = 'no_show',
  CANCEL = 'cancel'
}

export interface IAppointmentClient {
  id: string
  name: string | null
  phoneE164: string | null
}

export interface IAppointmentBookingAnswer {
  questionId: string | null
  prompt: string
  kind: 'text' | 'yes_no'
  value: string
}

export interface IAppointmentProfessional {
  id: string
  name: string
}

export interface IAppointmentService {
  id: string
  name: string
  durationMinutes: number
  price: IMoney
  requiresDeposit: boolean
}

export interface IAppointment {
  id: string
  // Instant in UTC. The agenda renders it in the business timezone.
  startsAt: string
  endsAt: string
  status: AppointmentStatusEnum
  /** Who receives the service. */
  client: IAppointmentClient
  /** Who managed the booking (may differ from the attendee). */
  bookingContact?: IAppointmentClient
  professional: IAppointmentProfessional
  service: IAppointmentService
  bookingAnswers?: IAppointmentBookingAnswer[]
  depositAmount: IMoney | null
  hasDepositReceipt: boolean
  depositReceiptReceivedAt: string | null
  depositVerifiedAt: string | null
}

/** What the write endpoints answer: ids and times, without the surrounding names. */
export interface IAppointmentSummary {
  id: string
  clientId: string
  bookingContactClientId?: string
  professionalId: string
  serviceId: string
  startsAt: string
  endsAt: string
  status: AppointmentStatusEnum
}

export interface IAppointmentChange {
  appointment: IAppointmentSummary
  // The change fell outside the policy window, so the business may keep the deposit.
  depositAtRisk: boolean
}

export interface IBookAppointmentAnswer {
  questionId: string
  value: string
}

export interface IBookAppointmentPayload {
  clientId: string
  /** Defaults to clientId on the API when omitted (panel books for the attendee). */
  bookingContactClientId?: string
  professionalId: string
  serviceId: string
  // Instant in UTC.
  startsAt: string
  // The API only demands it once the business has more than one active branch.
  branchId?: string
  /**
   * Staff only. Length of this appointment in minutes. Always sent from the panel so the
   * intent is explicit; the agent and the public page omit it and get the catalog length.
   */
  durationMinutes?: number
  answers?: IBookAppointmentAnswer[]
}

export interface IRescheduleAppointmentPayload {
  id: string
  startsAt: string
  // Moving the appointment to a different professional is allowed here.
  professionalId?: string
  /** Staff only. New length; omit to keep the span the appointment already had. */
  durationMinutes?: number
}

export interface ICancelAppointmentPayload {
  id: string
  reason?: string
}

export interface IAvailabilitySlot {
  // Instants in UTC, computed by the same calculator the agent uses.
  startsAt: string
  endsAt: string
}

export interface IAvailabilityParams {
  professionalId: string
  serviceId: string
  from: string
  to: string
  // The API only demands it once the business has more than one active branch.
  branchId?: string
  /** Staff only. Size free slots to this length instead of the service catalog. */
  durationMinutes?: number
}

export interface IAppointmentsParams {
  // Plain days (yyyy-MM-dd) read in the business timezone by the API.
  from?: string
  to?: string
  professionalIds?: string[]
  serviceIds?: string[]
  statuses?: AppointmentStatusEnum[]
  branchId?: string
}

export interface IAgendaFilterValues {
  professionalIds: string[]
  serviceIds: string[]
  statuses: AppointmentStatusEnum[]
}

export interface IScheduleBlock {
  id: string
  startsAt: string
  endsAt: string
  reason: string | null
  isActive: boolean
  // null blocks the whole business, not one professional.
  professional: IAppointmentProfessional | null
}

export interface IScheduleBlocksParams {
  // Unlike the appointments range, this endpoint takes instants: full UTC timestamps.
  from: string
  to: string
}

/** What the write endpoints answer: the block itself, without the professional name. */
export interface IScheduleBlockSummary {
  id: string
  professionalId: string | null
  startsAt: string
  endsAt: string
  reason: string | null
  isActive: boolean
}

export interface ICreateScheduleBlockPayload {
  // Left out or null blocks the whole business, which is what a holiday is.
  professionalId?: string | null
  // Instants in UTC.
  startsAt: string
  endsAt: string
  reason?: string | null
}

/** The panels the agenda can have open on top of the grid, one at a time. */
export enum AgendaPanelEnum {
  /** A free stretch was picked and it is not decided yet what it becomes. */
  SLOT_CHOICE = 'slot_choice',
  BOOKING = 'booking',
  BLOCKING = 'blocking'
}

/**
 * What already holds a stretch of the grid. Booking over either is refused by the API;
 * blocking over both is allowed, and is how an hour full of clients gets closed.
 */
export enum SlotConflictEnum {
  APPOINTMENT = 'appointment',
  BLOCK = 'block'
}

export interface IUpdateScheduleBlockPayload {
  id: string
  reason?: string | null
  // Nothing is deleted: lifting a block is turning it off.
  isActive?: boolean
}
