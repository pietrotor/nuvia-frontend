import type { IButtonProps } from 'design-system-eduno'

import {
  AgendaStatusFilterEnum,
  AppointmentActionEnum,
  AppointmentStatusEnum,
  type TAgendaStatusFilter
} from '../types'

interface IAppointmentStatusMeta {
  label: string
  /** Soft card used inside the calendar grid. */
  event: string
  /** Colour bar that makes the status readable without reading the label. */
  accent: string
  /** Pill used in the detail panel and the legend. */
  badge: string
  /** A cancelled or released slot is history, not agenda. */
  isDimmed: boolean
}

// Soft fills lean on the design-system semantic tokens (success / warning / info /
// destructive / muted). Same hues as before — one definition instead of repeating
// Tailwind palette classes per status.
export const APPOINTMENT_STATUS_META: Record<
  AppointmentStatusEnum,
  IAppointmentStatusMeta
> = {
  [AppointmentStatusEnum.CONFIRMED]: {
    label: 'Confirmada',
    event: 'bg-info/10 text-foreground hover:bg-info/15',
    accent: 'bg-info',
    badge: 'bg-info/15 text-info',
    isDimmed: false
  },
  [AppointmentStatusEnum.PENDING_DEPOSIT]: {
    label: 'Esperando seña',
    event: 'bg-warning/10 text-foreground hover:bg-warning/15',
    accent: 'bg-warning',
    badge: 'bg-warning/15 text-warning-foreground',
    isDimmed: false
  },
  [AppointmentStatusEnum.ATTENDED]: {
    label: 'Atendida',
    event: 'bg-success/10 text-foreground hover:bg-success/15',
    accent: 'bg-success',
    badge: 'bg-success/15 text-success',
    isDimmed: false
  },
  [AppointmentStatusEnum.NO_SHOW]: {
    label: 'Plantón',
    event: 'bg-destructive/10 text-foreground hover:bg-destructive/15',
    accent: 'bg-destructive',
    badge: 'bg-destructive/15 text-destructive',
    isDimmed: true
  },
  [AppointmentStatusEnum.CANCELLED]: {
    label: 'Cancelada',
    event: 'bg-muted text-muted-foreground hover:bg-muted',
    accent: 'bg-muted-foreground/50',
    badge: 'bg-muted text-muted-foreground',
    isDimmed: true
  },
  [AppointmentStatusEnum.RELEASED]: {
    label: 'Liberada',
    event: 'bg-muted text-muted-foreground hover:bg-muted',
    accent: 'bg-muted-foreground/40',
    badge: 'bg-muted text-muted-foreground',
    isDimmed: true
  }
}

/**
 * Every view built on appointments. The event stream and all mutations refresh through
 * this list, so a new query only has to be declared once — the fichas are here because an
 * appointment can now be attended or cancelled from a client or professional page, and
 * their history has to catch up like the grid does.
 */
export const AGENDA_QUERY_KEYS = [
  ['appointments'],
  ['schedule-blocks'],
  ['client-appointments'],
  ['professional-appointments']
]

/** Vocabulary of the history a ficha shows. */
export const APPOINTMENT_HISTORY_COPY = {
  upcoming: 'Próximas citas',
  past: 'Historial',
  attendedOne: 'visita atendida',
  attendedMany: 'visitas atendidas',
  noShowOne: 'plantón',
  noShowMany: 'plantones',
  cancelledOne: 'cancelada',
  cancelledMany: 'canceladas',
  favoriteService: 'Suele pedir',
  openAppointment: (service: string, when: string) =>
    `Ver la cita de ${service} del ${when}`
} as const

// Order the legend and the status filter by how much the status demands attention.
export const APPOINTMENT_STATUS_ORDER: AppointmentStatusEnum[] = [
  AppointmentStatusEnum.PENDING_DEPOSIT,
  AppointmentStatusEnum.CONFIRMED,
  AppointmentStatusEnum.ATTENDED,
  AppointmentStatusEnum.NO_SHOW,
  AppointmentStatusEnum.CANCELLED,
  AppointmentStatusEnum.RELEASED
]

// A slot in one of these is history: the hour went back to being free.
export const RELEASED_SLOT_STATUSES: AppointmentStatusEnum[] = [
  AppointmentStatusEnum.CANCELLED,
  AppointmentStatusEnum.RELEASED
]

export const AGENDA_STATUS_FILTER_LABELS: Record<TAgendaStatusFilter, string> = {
  [AgendaStatusFilterEnum.ACTIVE]: 'Solo activas',
  [AgendaStatusFilterEnum.ALL]: 'Todas, con canceladas',
  [AppointmentStatusEnum.PENDING_DEPOSIT]: 'Solo esperando seña',
  [AppointmentStatusEnum.CONFIRMED]: 'Solo confirmadas',
  [AppointmentStatusEnum.ATTENDED]: 'Solo atendidas',
  [AppointmentStatusEnum.NO_SHOW]: 'Solo plantones',
  [AppointmentStatusEnum.CANCELLED]: 'Solo canceladas',
  [AppointmentStatusEnum.RELEASED]: 'Solo liberadas'
}

// The order of the dropdown: the two overviews first, then the single statuses.
export const AGENDA_STATUS_FILTER_ORDER: TAgendaStatusFilter[] = [
  AgendaStatusFilterEnum.ACTIVE,
  AgendaStatusFilterEnum.ALL,
  ...APPOINTMENT_STATUS_ORDER
]

interface IConfirmationCopyInput {
  clientName: string
  /** The hour as the receptionist reads it on the grid, already in business time. */
  time: string
  /** Where the appointment is going, for the actions that move it. */
  target?: {
    day: string
    time: string
    /** Only set when the appointment is being handed to somebody else. */
    professionalName?: string
  }
}

interface IAppointmentActionMeta {
  label: string
  variant: IButtonProps['variant']
  /**
   * Naming the client and the hour is what makes the confirmation worth showing: it
   * catches the case where the wrong card was clicked.
   */
  question: (input: IConfirmationCopyInput) => string
  confirmLabel: string
  /** Cancelling lets the receptionist note why, so the history explains itself later. */
  asksForReason: boolean
  /** Rescheduling opens a panel to pick the new slot instead of asking yes or no. */
  opensPanel: boolean
  successMessage: string
}

export const APPOINTMENT_ACTION_META: Record<
  AppointmentActionEnum,
  IAppointmentActionMeta
> = {
  [AppointmentActionEnum.RESCHEDULE]: {
    label: 'Reagendar',
    variant: 'outline',
    question: ({ clientName, time, target }) => {
      if (!target) return `¿Mover la cita de ${clientName} de las ${time}?`

      const handover = target.professionalName
        ? ` con ${target.professionalName}`
        : ''

      return `¿Mover la cita de ${clientName} de las ${time} al ${target.day} a las ${target.time}${handover}?`
    },
    confirmLabel: 'Mover la cita',
    asksForReason: false,
    opensPanel: true,
    successMessage: 'Movimos la cita.'
  },
  [AppointmentActionEnum.ATTEND]: {
    label: 'Marcar atendida',
    variant: 'default',
    question: ({ clientName, time }) =>
      `¿Marcar como atendida la cita de ${clientName} de las ${time}?`,
    confirmLabel: 'Sí, la atendimos',
    asksForReason: false,
    opensPanel: false,
    successMessage: 'Marcamos la cita como atendida.'
  },
  [AppointmentActionEnum.NO_SHOW]: {
    label: 'Marcar plantón',
    variant: 'outline',
    question: ({ clientName, time }) =>
      `¿Marcar plantón la cita de ${clientName} de las ${time}?`,
    confirmLabel: 'Sí, no vino',
    asksForReason: false,
    opensPanel: false,
    successMessage: 'Marcamos la cita como plantón.'
  },
  [AppointmentActionEnum.CANCEL]: {
    label: 'Cancelar cita',
    variant: 'destructive',
    question: ({ clientName, time }) =>
      `¿Cancelar la cita de ${clientName} de las ${time}?`,
    confirmLabel: 'Sí, cancelar',
    asksForReason: true,
    opensPanel: false,
    successMessage: 'Cancelamos la cita.'
  }
}

/**
 * Said before booking, not after: a client who is told the appointment is confirmed and
 * then reads "Esperando seña" on the grid stops trusting the panel.
 */
export const REQUIRES_DEPOSIT_NOTICE =
  'Este servicio pide seña, así que la cita va a quedar en «Esperando seña» hasta que la clienta la pague y la verifiques.'

export const BOOKED_MESSAGE: Record<
  AppointmentStatusEnum.PENDING_DEPOSIT | AppointmentStatusEnum.CONFIRMED,
  string
> = {
  [AppointmentStatusEnum.PENDING_DEPOSIT]:
    'Agendamos la cita. Queda esperando la seña.',
  [AppointmentStatusEnum.CONFIRMED]: 'Agendamos la cita.'
}

export const APPOINTMENT_FORM_COPY = {
  title: 'Nueva cita',
  description: 'Agendá para una clienta que vino o llamó.',
  client: 'Clienta',
  service: 'Servicio',
  servicePlaceholder: 'Elegí el servicio',
  noServicesForProfessional: 'Esta profesional no atiende ningún servicio',
  when: 'Cuándo',
  change: 'Cambiar',
  withProfessional: (name: string) => `con ${name}`,
  slotRecheck: 'Confirmamos que el horario siga libre al guardar.',
  /* Reads in the footer, next to the button: what is about to be booked, or the one thing
   * still missing for it. */
  missingClient: 'Falta elegir la clienta',
  missingService: 'Falta elegir el servicio',
  missingSlot: 'Falta elegir el horario',
  ready: (start: string, end: string, price: string) =>
    `${start} – ${end} · ${price}`,
  submit: 'Agendar',
  back: 'Volver'
}

export const RESCHEDULE_FORM_COPY = {
  title: 'Reagendar la cita',
  when: 'Nuevo horario',
  submit: 'Mover la cita',
  back: 'Volver'
}

/**
 * Words of the only control that changes how long a booking lasts. It shows up while
 * booking, while moving and on the detail of a live appointment, so it is written once.
 */
export const APPOINTMENT_DURATION_COPY = {
  label: 'Duración',
  optionsAriaLabel: 'Duraciones',
  minutes: (minutes: number) => `${minutes} min`,
  range: (start: string, end: string) => `${start} – ${end}`,
  catalogHint: (minutes: number) => `El servicio dura ${minutes} min.`,
  customTrigger: 'Otra duración',
  endLabel: 'Termina a las',
  endHint: 'La ajustamos a bloques de 15 min.',
  edit: 'Ajustar',
  save: 'Guardar',
  cancel: 'Cancelar',
  updated: 'Cambiamos la duración de la cita.'
}

export const AGENDA_COPY = {
  title: 'Agenda',
  loadingCount: 'Cargando las citas…',
  count: (total: number) =>
    `${total} ${total === 1 ? 'cita' : 'citas'} en el período`,
  loadError: 'No pudimos cargar la agenda. Revisá tu conexión y volvé a intentar.',
  retry: 'Reintentar',
  newAppointment: 'Nueva cita',
  branchPlaceholder: 'Sucursal',
  legendAriaLabel: 'Leyenda de estados',
  emptyTeamTitle: 'Todavía no hay profesionales',
  emptyTeamDescription:
    'Agregá al equipo para poder ver columnas en el día y agendar citas.',
  emptyTeamAction: 'Ir a profesionales',
  emptyAppointmentsTitle: 'Sin citas en este período',
  emptyAppointments:
    'Tocá un horario libre para agendar, o usá Nueva cita. Los huecos grises son horas cerradas.',
  emptyAppointmentsAction: 'Nueva cita',
  scrollColumnsHint: (total: number) =>
    `Deslizá para ver los ${total} profesionales`,
  slotChoice: {
    title: '¿Qué agregamos acá?',
    appointment: 'Una cita',
    block: 'Un bloqueo'
  },
  requiresDepositBadge: 'Requiere seña',
  today: 'Hoy',
  datePicker: {
    open: 'Elegir fecha',
    chooseMonth: 'Elegir mes y año',
    chooseDay: 'Volver a los días',
    previousMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    previousYear: 'Año anterior',
    nextYear: 'Año siguiente'
  },
  previousPeriod: 'Período anterior',
  nextPeriod: 'Período siguiente',
  viewBy: (label: string) => `Ver por ${label.toLowerCase()}`,
  loadingStatus: 'Actualizando la agenda',
  filters: {
    trigger: 'Filtros',
    title: 'Filtrar agenda',
    description:
      'Marcá lo que querés ver. Lo que dejes sin marcar se muestra completo.',
    professional: 'Profesionales',
    service: 'Servicios',
    status: 'Estados',
    allProfessionals: 'Todo el equipo',
    allServices: 'Todos los servicios',
    activeStatuses: 'Solo activas',
    searchProfessionals: 'Buscar profesional…',
    searchServices: 'Buscar servicio…',
    noProfessionals: 'Ningún profesional coincide',
    noServices: 'No hay servicios que coincidan',
    selectAll: 'Todos',
    selectFiltered: 'Marcar los que se ven',
    apply: 'Aplicar',
    clear: 'Limpiar',
    clearAll: 'Limpiar todo',
    cancel: 'Cancelar',
    noFilters: 'Sin filtros: se ve toda la agenda',
    duration: (minutes: number) => `${minutes} min`,
    selectedOf: (selected: number, total: number) =>
      `${selected} de ${total} seleccionados`,
    professionalsSelected: (count: number) =>
      count === 1 ? '1 profesional' : `${count} profesionales`,
    servicesSelected: (count: number) =>
      count === 1 ? '1 servicio' : `${count} servicios`,
    statusesSelected: (count: number) =>
      count === 1 ? '1 estado' : `${count} estados`,
    activeCount: (count: number) =>
      count === 1 ? '1 filtro activo' : `${count} filtros activos`,
    remove: (label: string) => `Quitar filtro ${label}`
  }
}

/**
 * Sentinel for a block that closes the schedule of the whole team, which is what a holiday
 * is. It travels to the API as `professionalId: null`.
 */
export const WHOLE_BUSINESS = 'whole-business'

/** The reasons a schedule gets closed, offered so nobody has to type them every day. */
export const SCHEDULE_BLOCK_REASONS = [
  'Almuerzo',
  'Día libre',
  'Feriado',
  'Capacitación',
  'Mantenimiento'
]

export const SCHEDULE_BLOCK_MESSAGES = {
  created: 'Bloqueamos ese horario.',
  updated: 'Guardamos el bloqueo.',
  lifted: 'Liberamos el horario.',
  liftQuestion: '¿Liberar este horario y volver a ofrecerlo?'
}

/** Warning shown when the change fell outside the window the business promised. */
export const DEPOSIT_AT_RISK_MESSAGE =
  'El cambio quedó fuera del plazo de la política, así que la seña puede no devolverse. Avisale a la clienta.'

/**
 * Mirrors the transitions the `Appointment` entity accepts: attending and marking a
 * plantón only from `confirmed`, moving and cancelling from any live slot. A status with
 * no actions is terminal, and the drawer simply shows no buttons.
 */
export const APPOINTMENT_ACTIONS_BY_STATUS: Record<
  AppointmentStatusEnum,
  AppointmentActionEnum[]
> = {
  [AppointmentStatusEnum.PENDING_DEPOSIT]: [
    AppointmentActionEnum.RESCHEDULE,
    AppointmentActionEnum.CANCEL
  ],
  [AppointmentStatusEnum.CONFIRMED]: [
    AppointmentActionEnum.ATTEND,
    AppointmentActionEnum.NO_SHOW,
    AppointmentActionEnum.RESCHEDULE,
    AppointmentActionEnum.CANCEL
  ],
  [AppointmentStatusEnum.ATTENDED]: [],
  [AppointmentStatusEnum.NO_SHOW]: [],
  [AppointmentStatusEnum.CANCELLED]: [],
  [AppointmentStatusEnum.RELEASED]: []
}
