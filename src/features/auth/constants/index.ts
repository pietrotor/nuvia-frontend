import { SITE_NAME } from '@/config'
import { AppointmentStatusEnum } from '@/features/appointments/types'

import type { ILoginAgendaEntry, ILoginStoryScenario } from '../types'

// A month of not typing the password again on the phone of the owner; unchecked, the
// session dies with the browser, which is what the counter machine needs.
export const REMEMBERED_SESSION_DAYS = 30

export const LOGIN_COPY = {
  title: 'Iniciar sesión',
  subtitle:
    'Entrá con el correo y la contraseña con los que te dieron acceso al panel.',
  email: 'Correo',
  emailPlaceholder: 'vos@tunegocio.com',
  password: 'Contraseña',
  rememberMe: 'Mantener la sesión iniciada',
  submit: 'Entrar al panel',
  submitting: 'Entrando…',
  success: 'Listo, entraste.',
  forgotPassword: '¿Olvidaste tu contraseña?',
  help: 'Si no te llega el código, pedile a la dueña del negocio que revise tu usuario desde Configuración → Usuarios.',
  // Anchors the bottom of the form column so it stops floating in the middle of a void.
  footerTagline: 'Tu asistente de WhatsApp para agendar citas.',
  footerRights: (year: number) => `© ${year} ${SITE_NAME}`
} as const

export const PASSWORD_RESET_RESEND_COOLDOWN_SECONDS = 60
export const PASSWORD_RESET_CODE_LENGTH = 6

export const FORGOT_PASSWORD_COPY = {
  progress: {
    label: 'Progreso de recuperación',
    steps: ['Correo', 'Código', 'Contraseña']
  },
  emailStep: {
    eyebrow: 'Paso 1 de 3 · Identificá tu cuenta',
    title: 'Recuperar contraseña',
    subtitle:
      'Escribí el correo con el que entrás al panel. Te enviaremos un código seguro para continuar.',
    email: 'Correo',
    emailPlaceholder: 'vos@tunegocio.com',
    submit: 'Enviar código',
    submitting: 'Enviando…',
    backToLogin: 'Volver al inicio de sesión'
  },
  codeStep: {
    eyebrow: 'Paso 2 de 3 · Verificá tu correo',
    title: 'Ingresá el código',
    subtitle: 'Escribí los 6 dígitos que enviamos a',
    code: 'Código de verificación',
    submit: 'Verificar código',
    submitting: 'Verificando…',
    resend: 'Enviar otro código',
    resendWait: (seconds: number) =>
      `Podés pedir otro código en 00:${String(seconds).padStart(2, '0')}`,
    changeEmail: 'Cambiar correo',
    spamHint: 'Si no lo encontrás, revisá la carpeta de spam.'
  },
  passwordStep: {
    eyebrow: 'Paso 3 de 3 · Protegé tu cuenta',
    title: 'Creá tu nueva contraseña',
    subtitle:
      'Usá una contraseña distinta y difícil de adivinar. Vas a ver los requisitos mientras escribís.',
    password: 'Nueva contraseña',
    confirm: 'Confirmá la contraseña',
    submit: 'Guardar y volver al inicio',
    submitting: 'Guardando…'
  },
  requestAccepted:
    'Si ese correo está registrado, vas a recibir un código en unos segundos.',
  success: 'Listo. Ya podés entrar con tu nueva contraseña.',
  footerTagline: 'Tu asistente de WhatsApp para agendar citas.',
  footerRights: (year: number) => `© ${year} ${SITE_NAME}`
} as const

/*
 * Nothing on the door names a trade. The same panel runs a studio, a consulting room or a
 * workshop, so the examples talk about hours, people and appointments — never about what
 * is done during them.
 */
export const LOGIN_ASIDE_COPY = {
  headline: 'Tu WhatsApp, agendando solo.',
  body: 'El asistente contesta a tus clientes, ofrece los horarios libres y agenda la cita. Vos entrás al panel y el día ya está armado.',
  bridge: 'Y la cita aparece sola en tu agenda',
  today: 'Hoy',
  count: (total: number) => (total === 1 ? '1 cita' : `${total} citas`),
  now: '10:10',
  clientTime: '10:11',
  assistantTime: '10:12',
  typingLabel: 'El asistente está escribiendo',
  footer: 'Hecho en Bolivia para negocios que atienden con cita.'
} as const

/** The hours that are already taken before the loop books anything. */
export const LOGIN_AGENDA_BASE: ILoginAgendaEntry[] = [
  {
    time: '09:00',
    client: 'Ana Zeballos',
    service: 'Consulta',
    status: AppointmentStatusEnum.ATTENDED
  },
  {
    time: '16:00',
    client: 'Rocío Camacho',
    service: 'Control',
    status: AppointmentStatusEnum.PENDING_DEPOSIT
  }
]

/**
 * The examples the poster rotates through. Every booked hour falls between the two fixed
 * rows above and after the now line, so the day always reads the same shape and the card
 * never has to change size.
 */
export const LOGIN_STORY_SCENARIOS: ILoginStoryScenario[] = [
  {
    client: '¡Hola! ¿Tienen lugar para hoy?',
    assistant: '¡Hola! Sí, hoy tengo 10:30 con Meli. ¿Te lo reservo?',
    booked: {
      time: '10:30',
      client: 'Daniela Ríos',
      service: 'Sesión completa',
      status: AppointmentStatusEnum.CONFIRMED,
      isJustBooked: true
    }
  },
  {
    client: 'Quiero un turno para el mediodía',
    assistant: 'Perfecto, me queda libre 12:00. ¿Te lo agendo?',
    booked: {
      time: '12:00',
      client: 'Marcos Fuentes',
      service: 'Primera visita',
      status: AppointmentStatusEnum.CONFIRMED,
      isJustBooked: true
    }
  },
  {
    client: '¿Me pueden atender más tarde?',
    assistant: 'Sí, hoy queda 15:00 con Andrés. ¿Lo confirmo?',
    booked: {
      time: '15:00',
      client: 'Lucía Ferrer',
      service: 'Control mensual',
      status: AppointmentStatusEnum.CONFIRMED,
      isJustBooked: true
    }
  }
]
