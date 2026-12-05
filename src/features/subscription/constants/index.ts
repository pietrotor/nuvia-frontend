export const SUBSCRIPTION_COPY = {
  title: 'Tu plan',
  description: 'Estado de la suscripción y uso del período actual.',
  loadError: 'No pudimos cargar tu plan. Intentá de nuevo.',
  retry: 'Reintentar',
  unlimited: 'Sin límite',
  period: 'Período',
  status: 'Estado',
  nearLimitTitle: 'Estás cerca del límite de tu plan',
  nearLimitDescription:
    'Usaste casi todo el cupo de este período. Escribinos si necesitás ampliarlo.',
  pastDueTitle: 'Tu suscripción necesita atención',
  pastDueDescription:
    'Hay un problema con el período actual. El asistente puede pausarse hasta renovarlo.',
  expiredTitle: 'Tu período venció',
  expiredDescription:
    'Renovemos tu plan para que el asistente siga atendiendo por WhatsApp.'
} as const

export const SUBSCRIPTION_ALERT_COPY = {
  renew: 'Renovar plan',
  viewPlan: 'Ver mi plan',
  dismiss: 'Ocultar aviso',
  renewMessage: (planName: string) =>
    `Hola, quiero renovar mi plan ${planName} de Nuvi.`
} as const

export const USAGE_LABELS: Record<string, string> = {
  aiRepliesPerPeriod: 'Respuestas del asistente',
  professionals: 'Profesionales',
  services: 'Servicios',
  branches: 'Sucursales',
  panelUsers: 'Usuarios del panel'
}

export const STATUS_LABELS: Record<string, string> = {
  trialing: 'Prueba',
  active: 'Activa',
  past_due: 'Pago pendiente',
  suspended: 'Suspendida',
  cancelled: 'Cancelada'
}
