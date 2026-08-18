export const PROFESSIONALS_COPY = {
  title: 'Profesionales',
  description: 'El equipo que se agenda en la sucursal activa.',
  add: 'Agregar profesional',
  edit: 'Editar profesional',
  createTitle: 'Nuevo profesional',
  editTitle: 'Editar profesional',
  createDescription: 'Nombre y horario semanal en la sucursal activa.',
  editDescription: 'Los cambios aplican a las próximas citas de esta sucursal.',
  save: 'Guardar',
  created: 'Agregamos al profesional.',
  updated: 'Guardamos al profesional.',
  deactivated: 'Desactivamos al profesional.',
  deactivate: 'Desactivar',
  deactivateQuestion: (name: string) =>
    `¿Desactivar «${name}»? Ya no se va a ofrecer para citas nuevas.`,
  deactivateConfirm: 'Sí, desactivar',
  emptyTitle: 'Todavía no hay profesionales',
  emptyDescription:
    'Agregá al equipo de la sucursal activa para empezar a agendar.',
  searchLabel: 'Buscar por nombre o servicio',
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
    closed: 'No atiende',
    load: 'Citas',
    worksToday: 'Atiende hoy'
  },
  card: {
    loading: 'Cargando el equipo…',
    week: 'Semana',
    weekLabel: 'Días que atiende',
    noServices: 'Todavía sin servicios asignados',
    moreServices: (count: number) => `+${count}`,
    edit: 'Editar',
    openDetail: (name: string) => `Ver la ficha de ${name}`,
    noResultsTitle: 'Nadie coincide con la búsqueda',
    noResultsDescription: 'Probá con otro nombre o con el nombre de un servicio.'
  },
  fields: {
    name: 'Nombre',
    weeklyHours: 'Horario semanal',
    isActive: 'Activo',
    photo: 'Foto',
    photoHint: 'PNG, JPG o WEBP de hasta 2 MB.',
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
  historyEmptyTitle: 'Todavía no hay citas',
  historyEmptyDescription:
    'Cuando atienda, acá vas a ver lo que viene y lo que ya pasó.',
  tabs: {
    summary: 'Resumen',
    appointments: 'Citas',
    services: 'Servicios',
    schedule: 'Horarios'
  },
  detail: {
    schedule: 'Horario en la sucursal',
    week: 'Semana',
    viewInAgenda: 'Ver en agenda',
    closed: 'Cerrado',
    noAssignment:
      'No está asignada a la sucursal activa, así que todavía no tiene horario acá.',
    services: 'Servicios que realiza',
    noServices: 'Todavía no tiene servicios asignados.',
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
    record: 'Balance de citas',
    activity: 'Actividad',
    noUpcomingTitle: 'No tiene citas por venir',
    noUpcomingDescription:
      'Cuando le agenden, su próxima cita va a aparecer acá.',
    /**
     * The one line of the header: what she is doing today. The week and the catalogue are
     * right underneath, so repeating them here would spend the only line on a fact the
     * page already gives. `null` while the day is still being counted — a wrong "0 citas"
     * is worse than no number at all.
     */
    todayMeta: (shift: string, appointments: number | null) => {
      if (appointments === null) return `Hoy ${shift}`

      const load = appointments === 1 ? '1 cita' : `${appointments} citas`

      return `Hoy ${shift} · ${load}`
    },
    todayClosedMeta: 'Hoy no atiende'
  }
} as const
