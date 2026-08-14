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
    services: 'Servicios'
  },
  columns: {
    name: 'Sucursal',
    address: 'Dirección',
    phone: 'Teléfono',
    schedule: 'Horario',
    status: 'Estado',
    actions: 'Acciones'
  },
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
  }
}
