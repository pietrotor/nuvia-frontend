import type { IButtonProps } from 'design-system-eduno'

import {
  AgendaStatusFilterEnum,
  AgendaViewEnum,
  AppointmentActionEnum,
  AppointmentStatusEnum,
  SlotConflictEnum,
  type TAgendaStatusFilter
} from '../types'

interface IAppointmentStatusMeta {
  label: string
  /**
   * What the status means, in the words of somebody who has never used the panel. The
   * status control doubles as the legend of the grid, and a colour with a one-word label
   * next to it still does not say what to do about it.
   */
  meaning: string
  /** Soft card used inside the calendar grid. */
  event: string
  /** Colour bar that makes the status readable without reading the label. */
  accent: string
  /** Pill used in the detail panel and the status control. */
  badge: string
  /** A cancelled or released slot is history, not agenda. */
  isDimmed: boolean
}

/*
 * Soft fills lean on the design-system semantic tokens (success / warning / info /
 * destructive / muted). Same hues as before — one definition instead of repeating
 * Tailwind palette classes per status.
 *
 * The pill prints `text-foreground` rather than its own hue: `success`, `info` and
 * `destructive` sit between 3:1 and 4:1 against white, which is under the 4.5:1 that
 * label-sized text needs. The colour moves to the icon, where 3:1 is the bar it has to
 * clear — the same "colour plus text" split the panel uses everywhere else.
 */
export const APPOINTMENT_STATUS_META: Record<
  AppointmentStatusEnum,
  IAppointmentStatusMeta
> = {
  [AppointmentStatusEnum.CONFIRMED]: {
    label: 'Confirmada',
    meaning: 'La clienta ya pagó lo que tenía que pagar y la esperamos.',
    event: 'bg-info/10 text-foreground hover:bg-info/15',
    accent: 'bg-info',
    badge: 'bg-info/15 text-foreground',
    isDimmed: false
  },
  [AppointmentStatusEnum.PENDING_DEPOSIT]: {
    label: 'Esperando seña',
    meaning: 'Reservó el horario pero todavía no pagó la seña. Hay que cobrarle.',
    event: 'bg-warning/10 text-foreground hover:bg-warning/15',
    accent: 'bg-warning',
    badge: 'bg-warning/15 text-foreground',
    isDimmed: false
  },
  [AppointmentStatusEnum.ATTENDED]: {
    label: 'Atendida',
    meaning: 'Vino y ya se le hizo el servicio.',
    event: 'bg-success/10 text-foreground hover:bg-success/15',
    accent: 'bg-success',
    badge: 'bg-success/15 text-foreground',
    isDimmed: false
  },
  [AppointmentStatusEnum.NO_SHOW]: {
    label: 'Plantón',
    meaning: 'No vino y no avisó.',
    event: 'bg-destructive/10 text-foreground hover:bg-destructive/15',
    accent: 'bg-destructive',
    badge: 'bg-destructive/15 text-foreground',
    isDimmed: true
  },
  [AppointmentStatusEnum.CANCELLED]: {
    label: 'Cancelada',
    meaning: 'Se anuló, avisando antes.',
    event: 'bg-muted text-muted-foreground hover:bg-muted',
    accent: 'bg-muted-foreground/50',
    badge: 'bg-muted text-foreground',
    isDimmed: true
  },
  [AppointmentStatusEnum.RELEASED]: {
    label: 'Liberada',
    meaning: 'La seña no llegó a tiempo, así que el horario volvió a estar libre.',
    event: 'bg-muted text-muted-foreground hover:bg-muted',
    accent: 'bg-muted-foreground/40',
    badge: 'bg-muted text-foreground',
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
  ['appointment'],
  ['schedule-blocks'],
  ['client-appointments'],
  ['professional-appointments']
]

/** Vocabulary of the history a ficha shows. */
export const APPOINTMENT_HISTORY_COPY = {
  noShowOne: 'plantón',
  noShowMany: 'plantones',
  cancelledOne: 'cancelada',
  cancelledMany: 'canceladas',
  favoriteService: 'Suele pedir',
  openAppointment: (service: string, when: string) =>
    `Ver la cita de ${service} del ${when}`,
  upcomingTitle: 'Próximas citas',
  next: 'Próxima cita',
  open: 'Ver cita',
  withPerson: (name: string) => `con ${name}`,
  historyTitle: 'Historial de citas',
  historyDescription: 'Tocá una cita para ver el detalle.'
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

/**
 * A cancelled or released hour is a freed hour, and a plantón is not work either: none of
 * the three say anything about how full the day of a professional is.
 */
export const OCCUPIED_STATUSES: AppointmentStatusEnum[] = [
  AppointmentStatusEnum.PENDING_DEPOSIT,
  AppointmentStatusEnum.CONFIRMED,
  AppointmentStatusEnum.ATTENDED
]

/**
 * Statuses that still defend the hour: the API refuses a second booking that overlaps one
 * of these. Narrower than `OCCUPIED_STATUSES` on purpose — an attended or no-show
 * appointment counts towards how full a day was, but it no longer holds the slot, so a
 * walk-in can take the hour a plantón left free.
 */
export const SLOT_HOLDING_STATUSES: AppointmentStatusEnum[] = [
  AppointmentStatusEnum.PENDING_DEPOSIT,
  AppointmentStatusEnum.CONFIRMED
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

/**
 * Words of the confirmation that closes a drag on the grid. A drag can miss by one row and
 * by one column, so the question is asked as a before and after of what actually changed —
 * the hour, who takes it, how long it lasts — instead of one long sentence to re-read.
 */
export const MOVE_CONFIRM_COPY = {
  title: '¿Mover esta cita?',
  /** Dragging the top or bottom edge only stretches the appointment: nothing moves. */
  durationTitle: '¿Cambiar la duración?',
  subject: (clientName: string, serviceName: string) =>
    `${clientName} · ${serviceName}`,
  before: 'Ahora',
  after: 'Pasa a',
  when: (day: string, time: string) => `${day}, ${time}`,
  until: (time: string) => `hasta las ${time}`,
  handover: (from: string, to: string) => `La atiende ${to} en vez de ${from}`,
  durationChange: (from: number, to: number) =>
    `Dura ${to} min en vez de ${from} min`,
  confirm: 'Mover la cita',
  confirmDuration: 'Cambiar la duración',
  back: 'Volver'
}

interface IConfirmationCopyInput {
  clientName: string
  /** The hour as the receptionist reads it on the grid, already in business time. */
  time: string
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
    question: ({ clientName, time }) =>
      `¿Mover la cita de ${clientName} de las ${time}?`,
    confirmLabel: MOVE_CONFIRM_COPY.confirm,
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
  missingAnswers: 'Faltan respuestas del servicio',
  bookingQuestions: 'Antes de agendar',
  yes: 'Sí',
  no: 'No',
  ready: (start: string, end: string, price: string) =>
    `${start} – ${end} · ${price}`,
  submit: 'Agendar',
  back: 'Volver'
}

export const RESCHEDULE_FORM_COPY = {
  title: 'Reagendar la cita',
  when: 'Nuevo horario',
  submit: 'Mover la cita',
  back: 'Volver',
  /* Only the people who perform the service are on the list, so the drawer has to say why
   * somebody who does have a column on the agenda is missing from it. */
  onlyEligible: (serviceName: string) =>
    `Solo aparecen quienes realizan ${serviceName}.`,
  handoverRequired: (professionalName: string) =>
    `${professionalName} ya no realiza este servicio, así que hay que pasarle la cita a alguien que sí lo haga.`,
  noEligibleTitle: 'Nadie realiza este servicio',
  noEligibleDescription:
    'Asigná el servicio a alguien del equipo para poder mover esta cita.'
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
  branchAriaLabel: 'Sucursal que estás mirando',
  emptyTeamTitle: 'Todavía no hay profesionales',
  emptyTeamDescription:
    'Agregá al equipo para poder ver columnas en el día y agendar citas.',
  emptyTeamAction: 'Ir a profesionales',
  emptyAppointmentsTitle: 'Sin citas en este período',
  emptyAppointments:
    'Tocá un horario libre para agendar, o usá Nueva cita. Los huecos grises son horas cerradas.',
  emptyAppointmentsAction: 'Nueva cita',
  unnamedClient: 'Sin nombre',
  bookedBy: (name: string) => `Reservó ${name}`,
  bookingAnswers: 'Respuestas al reservar',
  /* Said while an appointment is in the air: the hatching over the columns that will not
   * take it has to be readable without being decoded. */
  dragBlockedHint: (serviceName: string) =>
    `Rayadas: no realizan ${serviceName}`,
  professionalOrder: {
    trigger: 'Ordenar',
    close: 'Cerrar',
    title: 'Ordenar profesionales',
    description:
      'Arrastrá para definir quién aparece primero en las columnas del día. El orden se guarda en este dispositivo.',
    dragHandleAriaLabel: (name: string) => `Mover a ${name}`,
    columnDragHandleAriaLabel: (name: string) =>
      `Reordenar columna de ${name}`
  },
  slotChoice: {
    title: '¿Qué agregamos acá?',
    appointment: 'Una cita',
    block: 'Un bloqueo',
    /* Said when the stretch is already taken. Only booking is off: closing an hour that
     * already has clients in it is exactly what blocking is for when the professional
     * cannot come. So the line names what is in the way, and the way out of it. */
    conflict: {
      [SlotConflictEnum.APPOINTMENT]:
        'Ya hay una cita en ese horario. Podés bloquearlo, pero no agendar otra.',
      [SlotConflictEnum.BLOCK]:
        'Ese horario está bloqueado. Liberalo para poder agendar.'
    } satisfies Record<SlotConflictEnum, string>
  },
  requiresDepositBadge: 'Requiere seña',
  today: 'Hoy',
  monthCell: {
    load: (total: number) => `${total} ${total === 1 ? 'cita' : 'citas'}`,
    empty: 'sin citas',
    open: (day: string, load: string) => `${day}, ${load}. Abrir el día`
  },
  datePicker: {
    open: 'Elegir fecha',
    chooseMonth: 'Elegir mes y año',
    chooseDay: 'Volver a los días',
    previousMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    previousYear: 'Año anterior',
    nextYear: 'Año siguiente'
  },
  /*
   * Named after what the arrow actually moves. "Período anterior" is the word of somebody
   * who wrote the calendar, not of somebody who books hair appointments.
   */
  previousPeriod: {
    [AgendaViewEnum.DAY]: 'Día anterior',
    [AgendaViewEnum.WEEK]: 'Semana anterior',
    [AgendaViewEnum.MONTH]: 'Mes anterior'
  } satisfies Record<AgendaViewEnum, string>,
  nextPeriod: {
    [AgendaViewEnum.DAY]: 'Día siguiente',
    [AgendaViewEnum.WEEK]: 'Semana siguiente',
    [AgendaViewEnum.MONTH]: 'Mes siguiente'
  } satisfies Record<AgendaViewEnum, string>,
  viewLabel: 'Cómo ver la agenda',
  viewBy: (label: string) => `Ver por ${label.toLowerCase()}`,
  /** Said on the button that is already showing today, instead of switching it off. */
  onToday: 'Ya estás en hoy',
  backToToday: 'Volver a hoy',
  loadingStatus: 'Actualizando la agenda',
  /** What the grid is showing, announced to a screen reader on every jump. */
  gridRegion: 'Citas del período',
  showing: (period: string, total: number) =>
    `${period}. ${total} ${total === 1 ? 'cita' : 'citas'}.`,
  daysStripLabel: 'Días de la semana',
  /*
   * The keyboard shortcut travels inside the tooltip of the control it belongs to, instead
   * of in a help panel nobody opens: whoever is using the mouse learns it on the way, and
   * it costs no room in the bar.
   */
  withShortcut: (label: string, key: string) => `${label} · ${key}`,
  statusFilter: {
    trigger: 'Estados',
    triggerHint: 'Qué significa cada color, y ver solo esas citas',
    title: 'Estados de las citas',
    description:
      'Cada color de la agenda es un estado. Tocá uno para ver solo esas citas.',
    all: 'Ver todos los estados',
    allHint: 'Sin filtro: se ven las citas activas',
    showingOnly: (count: number) =>
      count === 1 ? 'Viendo 1 estado' : `Viendo ${count} estados`,
    triggerAriaLabel: (count: number) =>
      count === 0
        ? 'Estados de las citas y qué significa cada color'
        : `Estados de las citas, ${count === 1 ? '1 estado filtrado' : `${count} estados filtrados`}`
  },
  filters: {
    trigger: 'Filtros',
    title: 'Filtrar por profesional y servicio',
    description:
      'Enfocá un servicio para agendar: solo ves a quienes lo dan; el resto de sus citas queda en gris. Sin marcar, se ve toda la agenda.',
    professional: 'Profesionales',
    service: 'Servicios',
    allProfessionals: 'Todo el equipo',
    allServices: 'Todos los servicios',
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
    close: 'Cerrar',
    noFilters: 'Sin filtros: se ve toda la agenda',
    duration: (minutes: number) => `${minutes} min`,
    selectedOf: (selected: number, total: number) =>
      `${selected} de ${total} seleccionados`,
    professionalsSelected: (count: number) =>
      count === 1 ? '1 profesional' : `${count} profesionales`,
    servicesSelected: (count: number) =>
      count === 1 ? '1 servicio' : `${count} servicios`,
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

/**
 * Said when an appointment is dropped on somebody who does not perform its service. The
 * API refuses that move, so the drop never travels: this is the whole answer.
 */
export const MOVE_BLOCKED_MESSAGE = (
  professionalName: string,
  serviceName: string
) =>
  `${professionalName} no realiza ${serviceName}. Pasala a alguien que sí lo haga o cambiá el servicio.`

/** Warning shown when the change fell outside the window the business promised. */
export const DEPOSIT_AT_RISK_MESSAGE =
  'El cambio quedó fuera del plazo de la política, así que la seña puede no devolverse. Avisale a la clienta.'

export const DEPOSIT_RECEIPT_COPY = {
  title: 'Seña',
  missing: 'Falta seña',
  review: 'Revisar seña',
  verified: 'Seña recibida',
  amount: 'Monto de la seña',
  noReceipt: 'Todavía no hay un comprobante para revisar.',
  receiptAlt: 'Comprobante de seña enviado por la clienta',
  loading: 'Cargando el comprobante',
  loadError: 'No pudimos cargar el comprobante.',
  retry: 'Reintentar',
  openReceipt: 'Ver comprobante',
  receiptDialogTitle: 'Comprobante de seña',
  upload: 'Subir comprobante',
  uploading: 'Subiendo comprobante…',
  replace: 'Reemplazar comprobante',
  uploadDescription: 'PNG, JPG o WEBP de hasta 10 MB.',
  invalidFile: 'Subí un comprobante PNG, JPG o WEBP de hasta 10 MB.',
  uploadSuccess: 'Guardamos el comprobante.',
  verify: 'Marcar seña recibida',
  verifyWithoutReceipt: 'Marcar seña recibida (sin comprobante)',
  verifyQuestion: '¿Confirmar que recibiste la seña?',
  verifyQuestionWithoutReceipt:
    '¿Confirmar la seña sin un comprobante adjunto?',
  verifySuccess: 'Confirmamos la seña y la cita.',
  close: 'Cerrar'
} as const

export const pendingDepositLabel = (hasReceipt: boolean): string =>
  hasReceipt ? DEPOSIT_RECEIPT_COPY.review : DEPOSIT_RECEIPT_COPY.missing

export const appointmentStatusLabel = (input: {
  status: AppointmentStatusEnum
  hasDepositReceipt: boolean
}): string =>
  input.status === AppointmentStatusEnum.PENDING_DEPOSIT
    ? pendingDepositLabel(input.hasDepositReceipt)
    : APPOINTMENT_STATUS_META[input.status].label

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
