export const CLIENTS_COPY = {
  title: 'Clientas',
  description: 'El libro de contactos del centro: nombre, WhatsApp y notas internas.',
  add: 'Agregar clienta',
  edit: 'Editar',
  createTitle: 'Nueva clienta',
  editTitle: 'Editar clienta',
  createDescription: 'Nombre, WhatsApp y notas que solo ve el equipo.',
  editDescription: 'Los cambios aplican a las próximas citas y conversaciones.',
  save: 'Guardar',
  cancel: 'Volver',
  created: 'Agregamos la clienta.',
  updated: 'Guardamos la clienta.',
  emptyTitle: 'Todavía no hay clientas',
  emptyDescription: 'Agregá la primera para tenerla a mano en la agenda.',
  searchLabel: 'Buscar por nombre o WhatsApp',
  loadError: 'No pudimos cargar las clientas.',
  retry: 'Reintentar',
  columns: {
    name: 'Nombre',
    phone: 'WhatsApp',
    notes: 'Notas',
    actions: 'Acciones'
  },
  actionsMenu: 'Acciones de la clienta',
  fields: {
    name: 'Nombre',
    phone: 'WhatsApp',
    email: 'Correo electrónico',
    birthDate: 'Fecha de nacimiento',
    identificationType: 'Tipo de documento',
    identificationNumber: 'Número de documento',
    address: 'Dirección',
    notes: 'Notas internas'
  },
  placeholders: {
    name: 'María López',
    phone: '71234567',
    email: 'maria@correo.com',
    identificationType: 'CI, pasaporte, NIT…',
    identificationNumber: '1234567 CB',
    address: 'Av. América 123',
    notes: 'Alergias, preferencias de horario, etc.'
  },
  detailTitle: 'Ficha de clienta',
  unnamedClient: 'Sin nombre',
  backToList: 'Volver a clientas',
  loadingDetail: 'Cargando la ficha…',
  detailLoadError: 'No pudimos cargar la ficha.',
  historyLoadError: 'No pudimos cargar el historial de citas.',
  historyEmptyTitle: 'Todavía no tiene citas',
  historyEmptyDescription:
    'Cuando agende, acá vas a ver lo que viene y lo que ya pasó.',
  tabs: {
    summary: 'Resumen',
    appointments: 'Reservas',
    data: 'Datos',
    activity: 'Actividad'
  },
  detail: {
    personalData: 'Datos personales',
    upcomingAppointments: 'Próximas reservas',
    noUpcomingTitle: 'No tiene próximas reservas',
    noUpcomingDescription:
      'Cuando vuelva a agendar, su próxima visita aparecerá acá.',
    contact: 'Contacto',
    notes: 'Notas internas',
    noNotes: 'Sin notas todavía. Anotá alergias, preferencias de horario o lo que convenga recordar.',
    record: 'Su historial',
    activity: 'Actividad',
    noData: 'Sin registrar',
    noActivityTitle: 'Todavía no hay actividad',
    noActivityDescription:
      'Las reservas y sus cambios de estado aparecerán acá.',
    appointmentActivity: (status: string) => `Reserva ${status}`,
    whatsapp: 'Escribir por WhatsApp',
    call: 'Llamar',
    copyPhone: 'Copiar número',
    copiedPhone: 'Número copiado',
    since: (month: string) => `Clienta desde ${month}`,
    lastVisit: (relative: string) => `última visita ${relative}`,
    neverVisited: 'todavía sin visitas',
    noAppointments: 'Todavía sin citas',
    noShowWarning: (count: number) =>
      count === 1 ? '1 plantón' : `${count} plantones`
  }
} as const
