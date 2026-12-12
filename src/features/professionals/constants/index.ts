/** Mirror the backend limits (OWNER_TEXT_LIMITS.professionalSpecialty / professionalBio). */
export const PROFESSIONAL_SPECIALTY_MAX_LENGTH = 255
export const PROFESSIONAL_BIO_MAX_LENGTH = 2000

export const PROFESSIONALS_COPY = {
  title: 'Profesionales',
  description: 'Todo el equipo del negocio y dónde atiende.',
  branchDescription: (branchName: string) =>
    `El equipo asignado a ${branchName}.`,
  add: 'Agregar profesional',
  edit: 'Editar profesional',
  createTitle: 'Nuevo profesional',
  editTitle: 'Editar profesional',
  createDescription: (branchName: string) =>
    `Nombre y horario semanal en ${branchName}.`,
  editDescription: (branchName: string) =>
    `Los cambios de horario aplican a las próximas citas de ${branchName}.`,
  save: 'Guardar',
  created: 'Agregamos al profesional.',
  updated: 'Guardamos al profesional.',
  deactivated: 'Desactivamos al profesional.',
  reactivated: 'Reactivamos al profesional.',
  assignmentsReactivated: (count: number) =>
    count > 1
      ? `Volvimos a asignarlo a ${count} sucursales.`
      : 'Volvimos a asignarlo a la sucursal.',
  deactivate: 'Desactivar',
  actionsMenu: 'Acciones del profesional',
  reactivate: 'Reactivar',
  deactivateQuestion: (name: string) =>
    `¿Desactivar «${name}» en todo el negocio? Ya no se va a ofrecer para citas nuevas en ninguna sucursal.`,
  deactivateConfirm: 'Sí, desactivar',
  emptyTitle: 'Todavía no hay profesionales',
  emptyDescription:
    'Agregá al equipo de la sucursal activa para empezar a agendar.',
  searchLabel: 'Buscar por nombre o servicio',
  branchFilterLabel: 'Filtrar por sucursal',
  allBranches: 'Todas las sucursales',
  loadError: 'No pudimos cargar los profesionales.',
  retry: 'Reintentar',
  noBranch:
    'No hay una sucursal activa. Configurá una sucursal para ver el equipo y sus horarios.',
  /**
   * The day of a professional, shared by the card of the catalogue and the header of her
   * ficha: two surfaces answering the same question deserve one wording.
   */
  today: {
    label: 'Hoy',
    shift: (start: string, end: string) => `${start} – ${end}`,
    sameShiftInBranches: (start: string, end: string, count: number) =>
      `${start} – ${end} · ${count} suc.`,
    multipleShifts: (count: number) => `${count} turnos · ${count} suc.`,
    closed: 'No atiende hoy',
    appointments: (count: number) =>
      count === 1 ? '1 cita agendada' : `${count} citas agendadas`,
    noAppointments: 'Sin citas todavía',
    worksToday: 'Atiende hoy'
  },
  card: {
    loading: 'Cargando el equipo…',
    week: 'Días que atiende',
    weekLabel: 'Días que atiende',
    branches: (count: number) => (count === 1 ? 'Sucursal' : 'Sucursales'),
    emptyValue: '—',
    todayMark: 'hoy',
    noServices: 'Todavía sin servicios asignados',
    noActiveBranch: 'Sin sucursal activa',
    outsideBranch: 'Fuera de esta sucursal',
    moreServices: (count: number) => `+${count}`,
    edit: 'Editar',
    openDetail: (name: string) => `Ver la ficha de ${name}`,
    noResultsTitle: 'Nadie coincide con la búsqueda',
    noResultsDescription: 'Probá con otro nombre o con el nombre de un servicio.',
    branchEmptyTitle: 'No hay profesionales en esta sucursal',
    branchEmptyDescription:
      'Elegí “Todas las sucursales” o asigná el equipo desde la configuración de la sucursal.'
  },
  fields: {
    name: 'Nombre',
    specialty: 'Especialidad',
    specialtyHint: 'Opcional. Tu asistente la menciona al presentar al equipo.',
    specialtyPlaceholder: 'Dermatología',
    bio: 'Presentación',
    bioHint:
      'Opcional. Una presentación corta que tu asistente puede compartir si le preguntan por esta persona. Lo que no escribas, no lo inventa.',
    bioPlaceholder: 'Atiende desde 2015 y se especializa en piel sensible.',
    bioCounter: (current: number) =>
      `${current} de ${PROFESSIONAL_BIO_MAX_LENGTH} caracteres`,
    weeklyHours: 'Horario semanal',
    isActive: 'Activo',
    photo: 'Foto',
    photoHint: 'PNG, JPG o WEBP de hasta 10 MB.',
    photoUpload: 'Subir foto',
    photoChange: 'Cambiar foto',
    photoRemove: 'Quitar foto',
    photoUploaded: 'Actualizamos la foto.',
    photoRemoved: 'Sacamos la foto.'
  },
  detailTitle: 'Ficha del profesional',
  backToList: 'Volver a profesionales',
  loadingDetail: 'Cargando la ficha…',
  detailLoadError: 'No pudimos cargar la ficha.',
  historyLoadError: 'No pudimos cargar el historial de citas.',
  historyEmptyTitle: 'Todavía no tiene citas pasadas',
  historyEmptyDescription:
    'Acá vas a ver cada cita atendida, plantón o cancelación.',
  /**
   * Two jobs, two tabs: what happens day to day, and what is configured once and left
   * alone. Anything read often belongs in the summary, not behind a tab.
   */
  tabs: {
    summary: 'Resumen',
    settings: 'Ajustes'
  },
  detail: {
    viewInAgenda: 'Ver en agenda',
    closed: 'Cerrado',
    noAssignment:
      'No está asignada a la sucursal activa, así que todavía no tiene horario acá.',
    facts: {
      today: 'Hoy',
      upcoming: 'Por venir',
      attended: 'Atendidas'
    },
    todayOff: 'No atiende',
    todayOffDetail: 'Hoy no tiene turno',
    inactiveDetail: 'Está fuera de la agenda',
    todayLoad: (appointments: number) => {
      if (appointments === 0) return 'Sin citas hoy'
      if (appointments === 1) return '1 cita hoy'

      return `${appointments} citas hoy`
    },
    nextAt: (when: string) => `Próxima: ${when}`,
    nothingBooked: 'Nada agendado',
    noShows: (count: number) =>
      count === 1 ? '1 plantón' : `${count} plantones`,
    noNoShows: 'Sin plantones',
    week: 'Horario semanal',
    weekAt: (branch: string) => `En ${branch}`,
    editSchedule: 'Editar',
    services: 'Servicios que realiza',
    servicesHint: 'Se asignan desde el catálogo de servicios.',
    openCatalog: 'Ver catálogo',
    noServices: 'Todavía no tiene servicios asignados.',
    notices: {
      title: 'Avisos por WhatsApp',
      none: 'No recibe avisos cuando le reservan, reagendan o cancelan una cita.',
      configure: 'Configurar avisos',
      manage: 'Gestionar'
    },
    calendar: {
      title: 'Google Calendar',
      none: 'Las citas de esta cuenta no se copian a ningún calendario. Conectá un Gmail y cada cita nueva, reagendada o cancelada aparece sola en su calendario.',
      connect: 'Conectar Google Calendar',
      reconnect: 'Reconectar',
      disconnect: 'Desconectar',
      active: 'Sincronizando',
      needsReconnect: 'Hay que reconectar',
      needsReconnectHint:
        'Google ya no acepta el acceso guardado, así que las citas nuevas no llegan a su calendario. Reconectá la cuenta para retomarlas.',
      oneWay:
        'Solo va de Nuvi a Google: lo que se cambie en el calendario no modifica las citas.',
      disconnectQuestion:
        '¿Desconectar Google Calendar? Las citas dejan de copiarse. Los eventos que ya están en el calendario se quedan como están.',
      disconnectConfirm: 'Sí, desconectar',
      disconnected: 'Desconectamos Google Calendar.',
      connected:
        'Google Calendar quedó conectado. Las citas de los próximos días ya se están copiando.',
      loadError: 'No pudimos cargar el estado de Google Calendar.',
      loading: 'Cargando Google Calendar…',
      readOnlyHint: 'Solo la dueña puede conectar o desconectar el calendario.',
      errors: {
        access_denied:
          'No se conectó: cancelaste el permiso en Google. Podés intentarlo de nuevo cuando quieras.',
        invalid:
          'No pudimos completar la conexión. Volvé a empezar desde el botón de conectar.',
        CALENDAR_AUTHORIZATION_INVALID:
          'El permiso de Google caducó antes de terminar. Volvé a conectar.',
        CALENDAR_SCOPE_NOT_GRANTED:
          'Falta el permiso para crear eventos en el calendario. En la pantalla de Google dejá marcada esa casilla.',
        CALENDAR_REFRESH_TOKEN_MISSING:
          'Google no entregó un acceso duradero. Quitá el acceso de Nuvi en tu cuenta de Google y conectá de nuevo.',
        CALENDAR_NOT_CONFIGURED:
          'La conexión con Google todavía no está habilitada en este entorno.',
        fallback:
          'No pudimos conectar Google Calendar. Volvé a intentar en un momento.'
      } as Record<string, string>
    },
    serviceWindows: 'Horarios por servicio',
    serviceWindowsDescription:
      'Opcional. Por defecto ofrece cada servicio en todo su horario. Activá un horario personalizado solo si en esta sucursal lo da en franjas distintas (por ejemplo, masajes de mañana y depilación de tarde).',
    serviceWindowsEmpty:
      'No hay servicios que pueda ofrecer en la sucursal activa. Asignalos en el catálogo y en la oferta de la sucursal.',
    serviceWindowCustom: 'Horario personalizado',
    serviceWindowInherit: 'Usa el horario completo',
    serviceWindowSave: 'Guardar horario',
    serviceWindowSaved: 'Guardamos el horario de ese servicio.',
    serviceWindowRemoved: 'Volvió al horario completo para ese servicio.',
    serviceWindowsLoading: 'Cargando horarios por servicio…',
    noUpcomingTitle: 'No tiene citas por venir',
    noUpcomingDescription:
      'Cuando le agenden, su próxima cita va a aparecer acá.'
  },
  notifications: {
    title: 'Avisos de citas',
    description:
      'Este WhatsApp recibe un aviso cuando se reserva, se reagenda o se cancela una cita de esta profesional.',
    emptyTitle: 'Todavía no hay un número',
    emptyDescription:
      'Agregá el WhatsApp de la profesional. Tiene que escribir ACTIVAR y el código para empezar a recibir avisos.',
    displayName: 'Nombre',
    phone: 'WhatsApp',
    phoneHint: 'Elegí el país y escribí el número local.',
    formTitleAdd: 'Agregar un número',
    formTitleChange: 'Cambiar el número',
    save: 'Guardar número',
    saved: 'Guardamos el número de avisos.',
    disable: 'Dejar de avisar',
    disableQuestion:
      '¿Dejar de enviar avisos de citas a este WhatsApp? El número queda desactivado.',
    disableConfirm: 'Sí, dejar de avisar',
    disabled: 'Dejamos de enviar avisos a este número.',
    pending: 'Pendiente de activar',
    active: 'Activo',
    paused: 'Pausado',
    activationTitle: 'Para activar, desde ese teléfono escribí:',
    activationCode: (code: string) => `ACTIVAR ${code}`,
    activationHint:
      'El código caduca en 7 días. Hasta que no active, no se envía ningún aviso.',
    loadError: 'No pudimos cargar los avisos de citas.',
    loading: 'Cargando avisos…',
    breaker:
      'Los envíos automáticos de WhatsApp están pausados. Revisá la conexión antes de seguir avisando.',
    budget:
      'Hay muchos avisos hoy. Vamos a agrupar los cambios para no saturar el número.',
    delivery: {
      pending: 'En cola',
      deferred: 'Diferido',
      dispatching: 'Enviando',
      accepted: 'Aceptado por WhatsApp',
      delivered: 'Entregado',
      failed: 'Falló el envío',
      unknown: 'Sin confirmación',
      suppressed: 'No se envió'
    }
  }
} as const
