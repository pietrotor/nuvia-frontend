import { PHONE_COUNTRY_OPTIONS } from '@/utils/phone/countries'

import {
  AgentToneEnum,
  BusinessCategoryEnum,
  type ClientReminderOffset,
  CurrencyCodeEnum,
  EmojiPolicyEnum,
  type ICategoryLexicon,
  SettingsSectionEnum
} from '../types'

export const AGENT_TONE_LABELS: Record<AgentToneEnum, string> = {
  [AgentToneEnum.FORMAL]: 'Formal',
  [AgentToneEnum.WARM]: 'Cálido'
}

export const AGENT_TONE_OPTIONS = [
  {
    value: AgentToneEnum.FORMAL,
    label: AGENT_TONE_LABELS[AgentToneEnum.FORMAL],
    hint: 'Las trata de usted. «¿En qué puedo ayudarle?»'
  },
  {
    value: AgentToneEnum.WARM,
    label: AGENT_TONE_LABELS[AgentToneEnum.WARM],
    hint: 'Las trata de tú, más cercano. «¿En qué te puedo ayudar?»'
  }
]

export const EMOJI_POLICY_LABELS: Record<EmojiPolicyEnum, string> = {
  [EmojiPolicyEnum.NONE]: 'Ninguno',
  [EmojiPolicyEnum.LIGHT]: 'Algunos',
  [EmojiPolicyEnum.EXPRESSIVE]: 'Bastantes'
}

export const EMOJI_POLICY_OPTIONS = [
  {
    value: EmojiPolicyEnum.NONE,
    label: EMOJI_POLICY_LABELS[EmojiPolicyEnum.NONE],
    hint: 'Mensajes directos, sin adornos.'
  },
  {
    value: EmojiPolicyEnum.LIGHT,
    label: EMOJI_POLICY_LABELS[EmojiPolicyEnum.LIGHT],
    hint: 'Uno de vez en cuando, para sonar amable.'
  },
  {
    value: EmojiPolicyEnum.EXPRESSIVE,
    label: EMOJI_POLICY_LABELS[EmojiPolicyEnum.EXPRESSIVE],
    hint: 'Mensajes alegres y bien expresivos.'
  }
]

export const BUSINESS_CATEGORY_LABELS: Record<BusinessCategoryEnum, string> = {
  [BusinessCategoryEnum.DEFAULT]: 'General',
  [BusinessCategoryEnum.ESTHETICS]: 'Estética',
  [BusinessCategoryEnum.SPA]: 'Spa',
  [BusinessCategoryEnum.BEAUTY]: 'Belleza',
  [BusinessCategoryEnum.MEDICAL]: 'Clínica y consultorio'
}

export const CURRENCY_OPTIONS = [
  {
    value: CurrencyCodeEnum.BOB,
    label: 'Bolivianos',
    hint: 'Los precios se muestran como Bs 150.'
  },
  {
    value: CurrencyCodeEnum.USD,
    label: 'Dólares',
    hint: 'Los precios se muestran como US$ 150.'
  }
]

export const COUNTRY_CODE_OPTIONS = PHONE_COUNTRY_OPTIONS.map(country => ({
  value: country.code,
  label: `${country.name} (${country.callingCode})`
}))

/**
 * Hours and minutes are asked in the words the owner already uses, not as a raw number.
 * Any value outside the list still opens as "Otro" so nothing configured before is lost.
 */
export const LEAD_TIME_PRESETS = [
  { value: 0, label: 'A último momento' },
  { value: 1, label: '1 hora antes' },
  { value: 2, label: '2 horas antes' },
  { value: 12, label: '12 horas antes' },
  { value: 24, label: '1 día antes' }
]

export const CANCEL_WINDOW_PRESETS = [
  { value: 2, label: '2 horas antes' },
  { value: 6, label: '6 horas antes' },
  { value: 12, label: '12 horas antes' },
  { value: 24, label: '1 día antes' },
  { value: 48, label: '2 días antes' }
]

export const AUTO_RESUME_PRESETS = [
  { value: 30, label: '30 minutos' },
  { value: 60, label: '1 hora' },
  { value: 240, label: '4 horas' },
  { value: 1440, label: '1 día' },
  { value: 0, label: 'Hasta que yo la reactive' }
]

/**
 * Sample greeting per tone and emoji policy, so the owner reads the combination she is
 * choosing instead of guessing what "cálido" and "expresivo" produce together.
 */
export const AGENT_PREVIEW_MESSAGES: Record<
  AgentToneEnum,
  Record<EmojiPolicyEnum, (agentName: string) => string>
> = {
  [AgentToneEnum.FORMAL]: {
    [EmojiPolicyEnum.NONE]: name =>
      `Buenas tardes. Soy ${name}, la asistente virtual del centro. ¿En qué puedo ayudarle?`,
    [EmojiPolicyEnum.LIGHT]: name =>
      `Buenas tardes 🙂 Soy ${name}, la asistente virtual del centro. ¿En qué puedo ayudarle?`,
    [EmojiPolicyEnum.EXPRESSIVE]: name =>
      `¡Buenas tardes! 🙌 Soy ${name}, la asistente virtual del centro ✨ ¿En qué puedo ayudarle?`
  },
  [AgentToneEnum.WARM]: {
    [EmojiPolicyEnum.NONE]: name =>
      `¡Hola! Soy ${name}, la asistente del centro. ¿En qué te puedo ayudar?`,
    [EmojiPolicyEnum.LIGHT]: name =>
      `¡Hola! 😊 Soy ${name}, la asistente del centro. ¿En qué te puedo ayudar?`,
    [EmojiPolicyEnum.EXPRESSIVE]: name =>
      `¡Holaaa! 💜 Soy ${name}, la asistente del centro ✨ Contame, ¿en qué te puedo ayudar? 😊`
  }
}

/** Menu of the settings screen, in the order the owner is most likely to need them. */
export const SETTINGS_SECTIONS = [
  {
    id: SettingsSectionEnum.ASSISTANT,
    title: 'Tu asistente',
    description: 'Su nombre y cómo les habla a tus clientas'
  },
  {
    id: SettingsSectionEnum.ANSWERS,
    title: 'Lo que responde',
    description: 'Preguntas frecuentes y datos de tu negocio'
  },
  {
    id: SettingsSectionEnum.BOOKING,
    title: 'Reservas',
    description: 'Con cuánta anticipación reservan y cuándo pueden cancelar'
  },
  {
    id: SettingsSectionEnum.WHATSAPP,
    title: 'WhatsApp',
    description: 'El número por el que atiende tu asistente'
  },
  {
    id: SettingsSectionEnum.BUSINESS,
    title: 'Tu negocio',
    description: 'Logo, moneda y el enlace de tu página de reservas'
  },
  {
    id: SettingsSectionEnum.PLAN,
    title: 'Tu plan',
    description: 'Qué incluye tu suscripción y cuánto llevás usado'
  }
]

export const BUSINESS_CONFIG_COPY = {
  title: 'Configuración',
  description: 'Lo que tu asistente necesita saber para atender a tus clientas.',
  menuLabel: 'Secciones de configuración',
  back: 'Configuración',
  loadError: 'No pudimos cargar la configuración.',
  loading: 'Cargando la configuración…',
  retry: 'Reintentar',
  saved: 'Listo, guardamos los cambios.',
  readOnly: 'Lo definimos nosotros. Si necesitás cambiarlo, escribinos.',
  saveBar: {
    clean: 'Todo guardado',
    dirty: 'Tenés cambios sin guardar',
    save: 'Guardar',
    discard: 'Descartar'
  },
  duration: {
    other: 'Otro',
    hours: 'horas',
    minutes: 'minutos'
  },
  whatsappBanner: {
    title: 'Tu WhatsApp no está conectado',
    description:
      'Mientras siga así, tu asistente no puede recibir ni responder mensajes.',
    action: 'Ver WhatsApp',
    needsRelinkTitle: 'Hay que volver a vincular WhatsApp',
    needsRelinkDescription:
      'La sesión se cerró. Hasta que escanees el código de nuevo, tu asistente no puede atender.'
  },
  whatsappLink: {
    connect: 'Vincular WhatsApp',
    reconnect: 'Volver a vincular',
    refreshQr: 'Nuevo código',
    cancelPairing: 'Cancelar',
    disconnect: 'Desvincular',
    disconnectConfirm:
      '¿Desvincular WhatsApp? Tu asistente deja de recibir y responder mensajes hasta que lo vuelvas a vincular.',
    disconnectConfirmLabel: 'Desvincular',
    pairingHint: 'Esperando que escanees el código…',
    stepsTitle: 'Cómo vincularlo',
    steps: [
      'Abrí WhatsApp en tu celular.',
      'Andá a Dispositivos vinculados.',
      'Tocá Vincular un dispositivo y escaneá este código.'
    ],
    pairingCodeLabel: 'Código de vinculación',
    connectedPhoneLabel: 'Número vinculado',
    needsRelink: 'Hay que volver a vincular',
    qrAriaLabel: 'Código QR para vincular WhatsApp',
    qrLoading: 'Generando el código QR…',
    connectedToast: 'WhatsApp vinculado. Tu asistente ya puede atender.',
    disconnectedToast: 'WhatsApp desvinculado.'
  },
  sections: {
    [SettingsSectionEnum.ASSISTANT]: {
      title: 'Tu asistente',
      description: 'Así se presenta y así le escribe a tus clientas por WhatsApp.'
    },
    [SettingsSectionEnum.ANSWERS]: {
      title: 'Lo que responde',
      description:
        'Tu asistente responde con lo que cargues acá. Lo que no esté, no se lo inventa: prefiere pasarte la conversación.'
    },
    [SettingsSectionEnum.BOOKING]: {
      title: 'Reservas',
      description:
        'Reglas para lo que tus clientas reservan solas. Desde el panel vos siempre podés agendar a cualquier hora libre.'
    },
    [SettingsSectionEnum.WHATSAPP]: {
      title: 'WhatsApp',
      description:
        'Vinculá el número por el que tu asistente conversa con tus clientas.'
    },
    [SettingsSectionEnum.BUSINESS]: {
      title: 'Tu negocio',
      description: 'Los datos que ven tus clientas en tu página de reservas.'
    },
    [SettingsSectionEnum.PLAN]: {
      title: 'Tu plan',
      description: 'Qué incluye tu suscripción y cuánto llevás usado.'
    }
  },
  preview: {
    title: 'Ejemplo de cómo escribe',
    note: 'Es solo un ejemplo. Cada respuesta la arma según lo que le pregunten.'
  },
  fields: {
    agentName: {
      label: '¿Cómo se llama tu asistente?',
      hint: 'Con ese nombre se presenta cuando le escribe a tus clientas.'
    },
    tone: {
      label: '¿Cómo trata a tus clientas?'
    },
    emojiPolicy: {
      label: '¿Usa emojis?'
    },
    handoffAutoResumeMinutes: {
      label: 'Cuando vos contestás, ¿cuánto espera para volver a responder sola?',
      hint: 'Si entrás a una conversación, tu asistente se queda callada para no pisarte.'
    },
    faq: {
      label: 'Preguntas frecuentes',
      hint: 'Escribí la pregunta como te la hacen tus clientas.'
    },
    faqQuestion: 'Pregunta',
    faqAnswer: 'Respuesta',
    minLeadTimeHours: {
      label: '¿Con cuánta anticipación te pueden reservar?',
      hint: 'Si te escriben más sobre la hora, tu asistente les ofrece un horario más adelante.'
    },
    cancelRescheduleHours: {
      label: '¿Hasta cuándo pueden cancelar o cambiar la cita?',
      hint: 'Después de ese plazo tu asistente les avisa que pueden perder la seña. La decisión final siempre es tuya.'
    },
    noShowMessage: {
      label: 'Mensaje cuando una clienta no llega',
      hint: 'Es lo que les manda cuando faltan sin avisar.'
    },
    clientReminders: {
      label: '¿Les recordamos la cita por WhatsApp?',
      hint: 'Tu asistente les escribe antes del turno. Elegí hasta tres avisos.',
      planLocked:
        'Tu plan no incluye recordatorios. Escribinos si querés activarlos.',
      maxSelected: 'Podés elegir hasta tres avisos.'
    },
    reminderOffsets: {
      label: '¿Cuándo les avisamos?',
      '24h': '1 día antes',
      '12h': '12 horas antes',
      '2h': '2 horas antes',
      '30m': '30 minutos antes'
    },
    thankYouAfterVisit: {
      label: '¿Les mandamos un gracias después de la visita?',
      hint: 'Un mensaje corto, unos 15 minutos después de marcar la cita como atendida.'
    },
    whatsappStatus: {
      label: 'Estado'
    },
    whatsappPhone: {
      label: 'Número de contacto',
      hint: 'Opcional. Elegí el país y escribí el número local. Vincular el WhatsApp es lo que enciende a tu asistente.',
      placeholder: '71234567'
    },
    whatsappQr: {
      label: 'Código para vincular'
    },
    businessCategory: {
      label: 'Rubro'
    },
    currency: {
      label: 'Moneda',
      hint: 'Con esta moneda se cargan los precios nuevos.'
    },
    countryCode: {
      label: 'País del negocio',
      hint: 'Define el código de país por defecto para WhatsApp y teléfonos del centro.'
    },
    logoUrl: {
      label: 'Logo',
      hint: 'Pegá el enlace de la imagen de tu logo.',
      placeholder: 'https://…'
    },
    slug: {
      label: 'Enlace de tu página de reservas',
      hint: 'Es lo que va al final del enlace que ponés en tu Instagram. Solo minúsculas, números y guiones.',
      placeholder: 'mi-centro'
    }
  },
  faq: {
    add: 'Agregar pregunta',
    remove: 'Quitar',
    empty: 'Todavía no cargaste ninguna pregunta frecuente.',
    entry: (index: number) => `Pregunta ${index}`
  },
  whatsappConnected: 'Conectado',
  whatsappDisconnected: 'Sin conectar'
}

export const CLIENT_REMINDER_OFFSET_OPTIONS: Array<{
  value: ClientReminderOffset
  label: string
}> = [
  { value: '24h', label: BUSINESS_CONFIG_COPY.fields.reminderOffsets['24h'] },
  { value: '12h', label: BUSINESS_CONFIG_COPY.fields.reminderOffsets['12h'] },
  { value: '2h', label: BUSINESS_CONFIG_COPY.fields.reminderOffsets['2h'] },
  { value: '30m', label: BUSINESS_CONFIG_COPY.fields.reminderOffsets['30m'] }
]

export const MAX_CLIENT_REMINDER_OFFSETS = 3

/** Mirrors the backend limit (OWNER_TEXT_LIMITS.businessDescription). */
export const BUSINESS_DESCRIPTION_MAX_LENGTH = 4000

/**
 * The description speaks about the people the business serves, and the word for them is
 * the business's own (cliente, clienta, paciente), so the copy takes the lexicon.
 */
export const buildBusinessDescriptionCopy = (lexicon: ICategoryLexicon) => ({
  label: '¿Cómo es tu negocio?',
  hint: 'Contale a tu asistente qué hacés, qué no hacés y con qué trabajás. Lo usa como información para responder: lo que no esté acá ni en las preguntas frecuentes, no lo inventa.',
  placeholder:
    'Somos un centro con estacionamiento propio. Trabajamos con cita previa…',
  suggestionsTitle: 'Para empezar, podés responder:',
  suggestionAriaLabel: (question: string) => `Agregar la pregunta: ${question}`,
  suggestions: [
    '¿Trabajan con seguros o convenios?',
    '¿Qué marcas o equipos usan?',
    `¿A qué ${lexicon.clientPlural} no atienden?`,
    '¿Hay estacionamiento o cómo se llega?',
    '¿Qué conviene saber antes de la primera visita?'
  ],
  counter: (current: number) =>
    `${current} de ${BUSINESS_DESCRIPTION_MAX_LENGTH} caracteres`
})
