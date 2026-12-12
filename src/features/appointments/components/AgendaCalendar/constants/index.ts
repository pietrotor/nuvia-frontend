import { AgendaViewEnum } from '../../../types'

export const AGENDA_VIEW_LABELS: Record<AgendaViewEnum, string> = {
  [AgendaViewEnum.DAY]: 'Día',
  [AgendaViewEnum.WEEK]: 'Semana',
  [AgendaViewEnum.MONTH]: 'Mes'
}

// Used when no professional has hours loaded yet, so the grid never opens on 24 hours.
export const FALLBACK_OPENING_HOUR = 8
export const FALLBACK_CLOSING_HOUR = 21

/**
 * One hour of grid is this tall, so a 30 min slot is 44px: two lines of card fit, and the
 * empty half hour is a touch target of the size a finger actually needs. It does not shrink
 * on a phone for that second reason — the vertical scroll is the cheaper thing to give up.
 */
export const HOUR_HEIGHT_PX = 88

/**
 * Short enough that the tip feels attached to what the pointer is on, long enough that
 * crossing the bar on the way somewhere else stays quiet.
 */
export const TOOLTIP_DELAY_MS = 200

/**
 * How long a finger has to stay on a column header before it picks it up. Long enough that
 * a swipe across the day is still a swipe, short enough that holding on purpose does not
 * feel like the screen stopped answering.
 */
export const COLUMN_DRAG_DELAY_MS = 250

/** How far the finger may drift inside that delay before it counts as a swipe. */
export const COLUMN_DRAG_TOLERANCE_PX = 8

export const AGENDA_MESSAGES = {
  date: 'Fecha',
  time: 'Hora',
  event: 'Cita',
  allDay: 'Todo el día',
  week: 'Semana',
  work_week: 'Semana laboral',
  day: 'Día',
  month: 'Mes',
  previous: 'Anterior',
  next: 'Siguiente',
  yesterday: 'Ayer',
  tomorrow: 'Mañana',
  today: 'Hoy',
  agenda: 'Agenda',
  noEventsInRange: 'No hay citas en este rango.',
  showMore: (total: number) => `+${total} más`
}

/** How an entry says its hours, on the card and in its preview. */
export const AGENDA_ENTRY_COPY = {
  range: (start: string, end: string) => `${start} – ${end}`,
  duration: (minutes: number) => `${minutes} min`
}

/** Delay before the entry preview opens, so dragging the pointer across the grid is quiet. */
export const AGENDA_ENTRY_TOOLTIP_DELAY_MS = 250

export const AGENDA_ENTRY_TOOLTIP_COPY = {
  service: 'Servicio',
  price: 'Precio',
  professional: 'Profesional',
  scope: 'Afecta a',
  wholeBusiness: 'Todo el negocio',
  blockKind: 'Horario bloqueado'
}

/** How many service chips the professional preview shows before collapsing the rest. */
export const PROFESSIONAL_PREVIEW_SERVICE_LIMIT = 3

/** Delay before the preview opens on mouse hover, so a pass-through does not flicker. */
export const PROFESSIONAL_PREVIEW_OPEN_DELAY_MS = 200

/** Delay before the preview closes when the pointer leaves trigger or content. */
export const PROFESSIONAL_PREVIEW_CLOSE_DELAY_MS = 150

export const PROFESSIONAL_PREVIEW_COPY = {
  hoursLabel: 'Horario',
  servicesLabel: 'Servicios',
  appointmentsLabel: 'Citas del día',
  closedDay: 'No trabaja este día',
  noHours: 'Sin horario este día',
  noServices: 'Sin servicios asignados',
  noAppointments: 'Sin citas',
  filterAction: 'Ver solo su agenda',
  triggerAriaLabel: (name: string, appointmentCount: number) =>
    appointmentCount === 0
      ? `Ver ficha de ${name}`
      : `Ver ficha de ${name}, ${appointmentCount === 1 ? '1 cita' : `${appointmentCount} citas`}`,
  onDuty: 'En jornada',
  startsAt: (time: string) => `Entra a las ${time}`,
  finished: 'Terminó su jornada',
  hoursRange: (start: string, end: string) => `${start} a ${end}`,
  appointmentsCount: (count: number) =>
    count === 1 ? '1 cita' : `${count} citas`,
  nextAppointment: (time: string) => `próxima a las ${time}`,
  moreServices: (count: number) => `+${count} más`
}
