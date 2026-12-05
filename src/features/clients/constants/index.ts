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
  backToList: (clientPlural: string) => `Volver a ${clientPlural}`,
  loadingDetail: 'Cargando la ficha…',
  detailLoadError: 'No pudimos cargar la ficha.',
  historyLoadError: 'No pudimos cargar el historial de citas.',
  historyEmptyTitle: 'Todavía no tiene citas',
  historyEmptyDescription:
    'Cuando agende, acá vas a ver lo que viene y lo que ya pasó.',
  detail: {
    facts: {
      visits: 'Visitas atendidas',
      lastVisit: 'Última visita',
      noShows: 'Plantones'
    },
    neverVisited: 'Todavía no vino',
    noVisitsHint: 'Se cuenta cuando marcás una cita como atendida',
    noCancellations: 'Nunca canceló',
    cancellations: (count: number) =>
      count === 1 ? 'Canceló 1 cita' : `Canceló ${count} citas`,
    upcoming: {
      emptyTitle: 'No tiene citas agendadas',
      emptyDescription: 'Escribile por WhatsApp para agendar su próxima visita.'
    },
    history: {
      emptyTitle: 'Todavía no tiene citas pasadas',
      emptyDescription: 'Acá vas a ver cada visita, plantón o cancelación.'
    },
    personalData: 'Datos personales',
    profile: {
      title: 'Contacto y datos',
      whatsapp: 'WhatsApp',
      email: 'Correo',
      birthDate: 'Cumpleaños',
      identification: 'Documento',
      address: 'Dirección',
      notLoaded: 'Sin cargar'
    },
    notes: {
      title: 'Notas internas',
      hint: 'Solo las ve tu equipo, nunca la persona.',
      empty: 'Anotá alergias, preferencias de horario o lo que convenga recordar.',
      add: 'Agregar nota'
    },
    editData: 'Editar datos',
    whatsapp: 'Escribir por WhatsApp',
    call: 'Llamar',
    copyPhone: 'Copiar número',
    copiedPhone: 'Número copiado',
    since: (client: string, month: string) => `${client} desde ${month}`,
    noAppointments: 'Todavía sin citas'
  }
} as const
