import type {
  TAgentTraceOutcome,
  TAgentTracePhase,
  TTraceCulprit,
  TTraceTone,
  TTracedToolStatus
} from '../types'

/** Color solo con texto al lado: acá el tono tiñe la superficie, nunca reemplaza la palabra. */
export const TONE_SURFACE: Record<TTraceTone, string> = {
  ok: 'border-emerald-600/30 bg-emerald-600/5',
  warning: 'border-amber-600/30 bg-amber-600/5',
  error: 'border-destructive/30 bg-destructive/5'
}

export const TONE_DOT: Record<TTraceTone, string> = {
  ok: 'bg-emerald-600',
  warning: 'bg-amber-600',
  error: 'bg-destructive'
}

export const AGENT_TRACES_COPY = {
  title: 'Trazas del agente',
  description:
    'Qué le escribieron al bot, qué datos consultó y por qué respondió lo que respondió.',
  tenantLabel: 'Negocio',
  tenantPlaceholder: 'Elegí un negocio',
  searchPlaceholder: 'Buscar por nombre o WhatsApp',
  conversationsEmpty:
    'Todavía no hay conversaciones con trazas en este negocio.',
  conversationsLoadError: 'No pudimos cargar las conversaciones.',
  threadEmpty: 'Elegí una conversación para ver el hilo.',
  threadLoadError: 'No pudimos cargar el hilo.',
  timelineEmpty: 'Tocá una respuesta del agente para ver qué pasó en ese turno.',
  timelineLoadError: 'No pudimos cargar la traza.',
  retry: 'Reintentar',
  inbound: 'Clienta',
  outbound: 'Agente',
  quotedMessage: 'En respuesta a',
  quotedImage: 'Imagen o comprobante',
  quotedUnavailable: 'Mensaje anterior no disponible',
  messageKind: {
    image: 'Imagen',
    audio: 'Audio',
    text: 'Mensaje de texto',
    other: 'Otro mensaje'
  } as Record<string, string>,
  staticPrompt: 'Prompt estático',
  volatilePrompt: 'Prompt volátil',
  sentMessages: 'Mensajes enviados al modelo',
  copyJson: 'Copiar',
  copied: 'Copiado',
  rounds: 'Rondas',
  tools: 'Herramientas',
  duration: 'Duración',
  tokens: 'Tokens',
  botPaused: 'Bot pausado',
  errorTurns: 'Con errores',
  turnsLabel: (count: number) => (count === 1 ? '1 turno' : `${count} turnos`),
  roundLabel: (round: number) => `Ronda ${round}`,
  toolChoiceLabel: (choice: string) => `Elección de tool: ${choice}`,
  metaLine: (rounds: number, tools: number, duration: string) =>
    `${rounds} rondas · ${tools} tools · ${duration}`,
  roundsHint: (rounds: number, duration: string) =>
    `${rounds} rondas · ${duration}`,
  toolCallsHint: (calls: number) =>
    calls === 1 ? '1 llamada' : `${calls} llamadas`,
  toolsAndDuration: (tools: number, duration: string) =>
    `${tools} tools · ${duration}`
}

export const TRACE_STORY_COPY = {
  sectionVerdict: 'Qué pasó',
  sectionStory: 'La historia del turno',
  sectionSteps: 'Paso a paso',
  sectionRaw: 'Datos crudos',
  askedTitle: '1. La clienta escribió',
  consultedTitle: '2. El bot consultó',
  answeredTitle: '3. El bot respondió',
  noInbound: '(sin texto)',
  noTools: 'No consultó ninguna herramienta: respondió con lo que ya tenía en el prompt.',
  noAnswer: 'No llegó a enviar ninguna respuesta.',
  toolArguments: 'Le pidió',
  emptyArguments: 'Sin parámetros',
  toolResult: 'Le devolvió',
  toolError: 'Error de la herramienta',
  toolNextActions: 'Próximos pasos sugeridos por la herramienta',
  offerableTimes: 'Horarios que las herramientas dejaron ofrecer',
  detectedTimes: 'Horarios que el bot mencionó sin respaldo',
  detectedClaims: 'Afirmaciones sin respaldo en los datos',
  detectedIncomplete: 'Motivo por el que la respuesta quedó incompleta',
  llmAskedTools: (names: string[]) => `Pidió ejecutar ${names.join(', ')}`,
  llmWroteText: 'Escribió la respuesta final',
  llmSaidNothing: 'No devolvió ni texto ni herramientas',
  guardRetry: 'La guarda lo detectó y lo hizo reintentar',
  guardHandoff: 'La guarda lo detectó y derivó a una persona',
  responsibleLabel: 'Responsable',
  whereToLook: 'Dónde mirar',
  emptyEvidence: 'Sin evidencia adicional',
  showRaw: 'Ver JSON',
  truncated: 'Payload recortado por tamaño'
}

export const VERDICT_COPY = {
  answeredWithTools: {
    title: 'Respondió usando los datos de las herramientas',
    detail:
      'Todas las herramientas devolvieron datos correctos y el texto final salió de ahí.'
  },
  answeredWithoutTools: {
    title: 'Respondió sin consultar ninguna herramienta',
    detail:
      'Lo que dijo salió del prompt (servicios, precios, horarios de atención) o del propio modelo. Si mencionó disponibilidad concreta, revisá el texto final.'
  },
  answeredToolWarning: {
    title: 'Respondió, pero una herramienta avisó de un problema',
    detail:
      'La respuesta salió igual. Revisá lo que devolvió la herramienta antes de darla por buena.'
  },
  answeredToolError: {
    title: 'Respondió, pero una herramienta falló',
    detail:
      'El modelo siguió adelante sin esos datos. Es el caso típico de respuesta incompleta o inventada.'
  },
  guardRetryOk: {
    title: 'El bot se desvió y la guarda lo corrigió',
    detail:
      'El primer intento mencionó cosas que los datos no respaldaban. Se le pidió reescribir y la respuesta final ya salió corregida.'
  },
  handoffSchedule: {
    title: 'El modelo inventó horarios y se derivó a una persona',
    detail:
      'Ofreció horarios que ninguna herramienta devolvió como disponibles, insistió después del reintento y por eso no se le contestó a la clienta.'
  },
  handoffClaims: {
    title: 'El modelo afirmó cosas sin respaldo y se derivó a una persona',
    detail:
      'Dijo cosas que los datos consultados no sostienen, insistió después del reintento y por eso no se le contestó a la clienta.'
  },
  handoffIncomplete: {
    title: 'La respuesta se cortó y se derivó a una persona',
    detail:
      'El modelo agotó el presupuesto de tokens antes de terminar el texto, así que no se envió nada a medias. Revisá LLM_MAX_TOKENS: en modelos que razonan, el pensamiento consume ese mismo presupuesto.'
  },
  maxRounds: {
    title: 'Se quedó sin rondas antes de escribir la respuesta',
    detail:
      'El modelo siguió pidiendo herramientas hasta agotar el límite del loop. Suele pasar cuando una herramienta no le da lo que espera.'
  },
  failedTool: {
    title: 'El turno se cortó por un error de herramienta',
    detail: 'La ejecución tiró excepción y el turno terminó sin respuesta.'
  },
  failedSystem: {
    title: 'El turno se cortó por un error del sistema',
    detail:
      'Falló algo fuera del modelo y de las herramientas (LLM caído, timeout, persistencia).'
  },
  skipped: {
    title: 'El bot no respondió a propósito',
    detail: 'No hubo llamada al modelo en este turno.'
  }
}

export const TURN_CHIP_COPY = {
  answeredWithTools: 'Respondió con datos reales',
  answeredNoTools: 'Respondió sin consultar datos',
  answeredToolError: 'Respondió con una herramienta fallida',
  openTrace: 'Ver qué pasó'
}

export const OUTCOME_LABELS: Record<TAgentTraceOutcome, string> = {
  answered: 'Respondió',
  max_rounds: 'Sin respuesta (máx. rondas)',
  handoff_claims: 'Handoff (afirmaciones)',
  handoff_schedule: 'Handoff (horarios)',
  handoff_incomplete: 'Handoff (respuesta cortada)',
  failed: 'Falló',
  skipped_paused: 'Omitido (pausado)',
  skipped_quota: 'Omitido (cuota)',
  skipped_superseded: 'Omitido (superado)',
  skipped_non_text: 'Omitido (no texto)',
  short_circuit_greeting: 'Saludo respondido sin modelo'
}

export const SKIPPED_REASONS: Partial<Record<TAgentTraceOutcome, string>> = {
  skipped_paused: 'La conversación estaba pausada por una persona del negocio.',
  skipped_quota: 'El negocio se quedó sin cuota de mensajes.',
  skipped_superseded:
    'Llegó otro mensaje de la clienta antes de terminar y este turno se descartó.',
  skipped_non_text:
    'El mensaje no era texto (audio, imagen o similar) y el agente no lo procesa.'
}

export const CULPRIT_LABELS: Record<TTraceCulprit, string> = {
  none: 'Sin fallas',
  llm: 'El modelo',
  tool: 'Una herramienta',
  system: 'El sistema'
}

export const TOOL_STATUS_LABELS: Record<TTracedToolStatus, string> = {
  success: 'OK',
  warning: 'Advertencia',
  error: 'Error'
}

export const PHASE_LABELS: Record<TAgentTracePhase, string> = {
  initial: 'Turno normal',
  claim_retry: 'Reintento por afirmaciones',
  schedule_retry: 'Reintento por horarios'
}

export const GUARD_LABELS = {
  claims: 'Guarda de afirmaciones',
  offered_times: 'Guarda de horarios',
  incomplete_answer: 'Guarda de respuesta cortada'
} as const
