export interface IAppointmentDurationFieldProps {
  /** UTC instant of the chosen start, or null until a slot is picked. */
  startsAt: string | null
  durationMinutes: number
  timeZone: string
  /** Catalog length of the service: what the booking lasts when nobody changes it. */
  catalogDurationMinutes?: number | null
  onChange: (durationMinutes: number) => void
  disabled?: boolean
}
