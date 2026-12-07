/** Mirrors the backend limit (OWNER_TEXT_LIMITS.serviceDetail). */
export const SERVICE_DETAIL_MAX_LENGTH = 2000

/**
 * Worded without the word for the person the business serves (cliente, clienta,
 * paciente) or for the service, since those change per business and carry gender.
 */
export const SERVICE_DETAILS_COPY = {
  sectionTitle: 'Lo que tu asistente puede contar',
  sectionHint:
    'Cuando alguien pregunte por esto, tu asistente cuenta solo lo que escribas acá, tal cual. Lo que dejes vacío no lo inventa: ofrece consultarlo con tu equipo.',
  includes: {
    label: '¿Qué incluye?',
    placeholder: 'Limpieza profunda, extracción y mascarilla.'
  },
  excludes: {
    label: '¿Qué no incluye?',
    placeholder: 'No incluye peeling ni tratamientos con láser.'
  },
  preparation: {
    label: '¿Qué hay que hacer antes de venir?',
    placeholder: 'Venir sin maquillaje. Llegar 10 minutos antes.',
    hint: 'Solo lo que indica tu negocio. Si alguien consulta por su caso personal, tu asistente te pasa la conversación.'
  },
  counter: (current: number) =>
    `${current} de ${SERVICE_DETAIL_MAX_LENGTH} caracteres`
}

export const SERVICES_COPY = {
  title: 'Servicios',
  description: 'El catálogo que el agente ofrece y que se agenda desde el panel.',
  add: 'Agregar servicio',
  edit: 'Editar servicio',
  createTitle: 'Nuevo servicio',
  editTitle: 'Editar servicio',
  createDescription: 'Nombre, duración, precio y quién lo hace.',
  editDescription: 'Los cambios aplican a las próximas citas.',
  save: 'Guardar',
  created: 'Agregamos el servicio.',
  updated: 'Guardamos el servicio.',
  deactivated: 'Desactivamos el servicio.',
  deactivate: 'Desactivar',
  deactivateQuestion: (name: string) =>
    `¿Desactivar «${name}»? Ya no se va a ofrecer para citas nuevas.`,
  deactivateConfirm: 'Sí, desactivar',
  emptyTitle: 'Todavía no hay servicios',
  emptyDescription: 'Agregá el primero para empezar a agendar.',
  searchLabel: 'Buscar por nombre',
  loadError: 'No pudimos cargar los servicios.',
  retry: 'Reintentar',
  columns: {
    name: 'Servicio',
    duration: 'Duración',
    price: 'Precio',
    deposit: 'Seña',
    team: 'Profesionales',
    status: 'Estado',
    actions: 'Acciones'
  },
  actionsMenu: 'Acciones del servicio',
  noDeposit: 'Sin seña',
  /** Bare figures: the column header already says these are deposits. */
  depositAmount: (formatted: string) => formatted,
  depositPercent: (percent: number) => `${percent}%`,
  fields: {
    name: 'Nombre',
    description: 'Descripción',
    descriptionHint:
      'Opcional. Ayuda al agente a entender de qué trata el servicio.',
    keywords: 'Cómo lo puede pedir una clienta',
    keywordsHint:
      'Separá con comas: masaje chino, descontracturante, piedras…',
    keywordsPlaceholder: 'masaje chino, descontracturante',
    duration: 'Duración (minutos)',
    price: 'Precio',
    requiresDeposit: 'Pide seña',
    depositSection: 'Cómo se calcula la seña',
    depositAmount: 'Monto de la seña',
    depositPercent: 'Porcentaje de la seña',
    depositModeAmount: 'Monto fijo',
    depositModePercent: 'Porcentaje',
    clientChooses: 'La clienta elige profesional',
    professionals: 'Quién lo hace',
    bookingQuestions: 'Preguntas al reservar',
    bookingQuestionsHint:
      'Opcional. Lo que hay que preguntar antes de agendar (zona, alergias conocidas, etc.). No es historial clínico.',
    questionPrompt: 'Pregunta',
    questionKind: 'Tipo',
    questionKindText: 'Texto',
    questionKindYesNo: 'Sí / No',
    questionRequired: 'Obligatoria',
    questionActive: 'Activa',
    addQuestion: 'Agregar pregunta',
    removeQuestion: 'Quitar',
    isActive: 'Activo'
  }
}
