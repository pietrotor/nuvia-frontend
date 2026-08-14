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
  card: {
    loading: 'Cargando el equipo…',
    todayShift: (start: string, end: string) => `Hoy ${start} – ${end}`,
    todayClosed: 'Hoy no atiende',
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
  detail: {
    schedule: 'Horario en la sucursal',
    closed: 'Cerrado',
    noAssignment:
      'No está asignada a la sucursal activa, así que todavía no tiene horario acá.',
    services: 'Servicios que realiza',
    noServices: 'Todavía no tiene servicios asignados.',
    record: 'Su historial',
    activity: 'Actividad',
    summary: (services: number, days: number) => {
      const serviceLabel =
        services === 1 ? '1 servicio' : `${services} servicios`
      const dayLabel = days === 1 ? '1 día' : `${days} días`

      return `${serviceLabel} · atiende ${dayLabel} por semana`
    }
  }
} as const
