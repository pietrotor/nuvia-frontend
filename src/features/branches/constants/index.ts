export const BRANCHES_COPY = {
  title: 'Sucursales',
  description: 'Los locales donde se atiende y se agenda.',
  add: 'Agregar sucursal',
  edit: 'Editar',
  createTitle: 'Nueva sucursal',
  createDescription: 'Nombre, ubicación y horario de atención.',
  save: 'Guardar',
  created: 'Agregamos la sucursal.',
  updated: 'Guardamos la sucursal.',
  deactivated: 'Desactivamos la sucursal.',
  deactivate: 'Desactivar',
  deactivateQuestion: (name: string) =>
    `¿Desactivar «${name}»? Ya no se va a ofrecer para citas nuevas.`,
  deactivateConfirm: 'Sí, desactivar',
  emptyTitle: 'Todavía no hay sucursales',
  emptyDescription: 'Agregá el primer local para empezar a configurar el equipo.',
  searchLabel: 'Buscar por nombre',
  loadError: 'No pudimos cargar las sucursales.',
  retry: 'Reintentar',
  primaryBadge: 'Principal',
  noAddress: 'Sin dirección',
  noPhone: 'Sin teléfono',
  detailLoadError: 'No pudimos cargar la sucursal.',
  detailDescription: 'Datos, horarios, equipo y servicios de este local.',
  loadingDetail: 'Cargando la sucursal…',
  backToList: 'Volver al listado',
  tabs: {
    data: 'Datos',
    hours: 'Horarios',
    team: 'Equipo',
    services: 'Servicios',
    deposits: 'Señas',
    notifications: 'Avisos'
  },
  columns: {
    name: 'Sucursal',
    address: 'Dirección',
    phone: 'Teléfono',
    schedule: 'Horario',
    status: 'Estado',
    actions: 'Acciones'
  },
  actionsMenu: 'Acciones de la sucursal',
  fields: {
    name: 'Nombre',
    slug: 'Slug',
    address: 'Dirección',
    mapsUrl: 'Enlace de Google Maps',
    phone: 'Teléfono',
    timezone: 'Zona horaria',
    isPrimary: 'Sucursal principal',
    weeklyHours: 'Horario semanal',
    professional: 'Profesional',
    service: 'Servicio',
    priceOverride: 'Precio en esta sucursal (opcional)'
  },
  team: {
    title: 'Equipo de la sucursal',
    description: 'Profesionales que atienden acá y su horario en este local.',
    assign: 'Asignar profesional',
    assigned: 'Asignamos al profesional.',
    removed: 'Sacamos al profesional de esta sucursal.',
    remove: 'Quitar de la sucursal',
    removeQuestion: (name: string) =>
      `¿Quitar a «${name}» de esta sucursal? Ya no va a aparecer para agendar acá.`,
    removeConfirm: 'Sí, quitar',
    empty: 'Todavía no hay profesionales en esta sucursal.',
    columns: {
      name: 'Profesional',
      schedule: 'Horario',
      status: 'Estado',
      actions: 'Acciones'
    }
  },
  services: {
    title: 'Servicios en la sucursal',
    description: 'Qué servicios se ofrecen acá y con qué precio.',
    offer: 'Ofrecer servicio',
    offered: 'Ofrecimos el servicio en esta sucursal.',
    removed: 'Sacamos el servicio de esta sucursal.',
    remove: 'Dejar de ofrecer',
    removeQuestion: (name: string) =>
      `¿Dejar de ofrecer «${name}» en esta sucursal?`,
    removeConfirm: 'Sí, dejar de ofrecer',
    empty: 'Todavía no hay servicios en esta sucursal.',
    catalogPrice: 'Precio del catálogo',
    columns: {
      name: 'Servicio',
      price: 'Precio',
      status: 'Estado',
      actions: 'Acciones'
    }
  },
  sections: {
    data: {
      title: 'Datos de la sucursal',
      description: 'Nombre, contacto y si es la sucursal principal.'
    },
    hours: {
      title: 'Horario de atención',
      description: 'Cuándo abre este local para citas y consultas.'
    }
  },
  notifications: {
    title: 'Observadores de la sucursal',
    description:
      'Hasta tres WhatsApp reciben avisos de cualquier cita de este local. Cada número tiene que activarse con un código.',
    emptyTitle: 'Todavía no hay observadores',
    emptyDescription:
      'Agregá el WhatsApp de la dueña o de recepción si quieren enterarse de las citas de esta sucursal.',
    displayName: 'Nombre',
    phone: 'WhatsApp',
    phoneHint: 'Elegí el país y escribí el número local.',
    add: 'Agregar observador',
    added: 'Agregamos el observador.',
    disable: 'Quitar',
    disableQuestion: (name: string) =>
      `¿Dejar de enviar avisos a «${name}»?`,
    disableConfirm: 'Sí, quitar',
    disabled: 'Sacamos a este observador.',
    pending: 'Pendiente de activar',
    active: 'Activo',
    paused: 'Pausado',
    activationTitle: 'Para activar, desde ese teléfono escribí:',
    activationCode: (code: string) => `ACTIVAR ${code}`,
    activationHint:
      'El código caduca en 7 días. Hasta que no active, no se envía ningún aviso.',
    loadError: 'No pudimos cargar los avisos de la sucursal.',
    loading: 'Cargando avisos…',
    limitReached: 'Esta sucursal ya tiene el máximo de 3 observadores.',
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
}
