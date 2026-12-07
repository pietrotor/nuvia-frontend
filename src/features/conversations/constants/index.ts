import { ConversationAttentionStateEnum } from '../types'

/** The API returns at most 100 per page; the inbox grows by this step. */
export const CONVERSATIONS_PAGE_SIZE = 50

/** Messages come newest-first from the API and are shown oldest-first. */
export const MESSAGES_PAGE_SIZE = 50

/**
 * No realtime event exists for conversations yet, so the inbox polls. React Query pauses
 * the interval while the tab is hidden.
 */
export const CONVERSATIONS_REFETCH_MS = 15_000
export const MESSAGES_REFETCH_MS = 6_000

/** Mirrors `SendManualMessageDto` in the API. */
export const MANUAL_MESSAGE_MAX_LENGTH = 1000

/** Query-string keys that make the open conversation and filter deep-linkable. */
export const CONVERSATIONS_SEARCH_PARAMS = {
  conversation: 'c',
  filter: 'filter'
} as const

export const CONVERSATIONS_COPY = {
  title: 'Conversaciones',
  description:
    'Lo que escriben por WhatsApp y lo que responde el asistente. Entrá a una conversación para contestar vos.',
  filterLabel: 'Filtrar conversaciones',
  filterAll: 'Todas',
  filterAttention: 'Esperan respuesta',
  listLabel: 'Lista de conversaciones',
  openConversation: 'Abrir conversación',
  loadMore: 'Ver más conversaciones',
  loadError: 'No pudimos cargar las conversaciones.',
  retry: 'Reintentar',
  emptyTitle: 'Todavía no hay conversaciones',
  emptyDescription:
    'Cuando alguien escriba al WhatsApp del negocio, la conversación aparece acá.',
  emptyAttentionTitle: 'Nadie está esperando una respuesta',
  emptyAttentionDescription:
    'Cuando el asistente derive una conversación a una persona, la vas a ver acá.',
  noSelectionTitle: 'Elegí una conversación',
  noSelectionDescription:
    'Seleccioná una de la lista para leerla y, si hace falta, contestar.',
  unknownContact: 'Número sin guardar',
  conversationFallback: 'Conversación',
  back: 'Volver a las conversaciones',
  threadLabel: 'Mensajes de la conversación',
  threadLoadError: 'No pudimos cargar los mensajes.',
  threadEmpty: 'Todavía no hay mensajes en esta conversación.',
  loadOlder: 'Ver mensajes anteriores',
  handoffReason: 'Motivo',
  openWhatsapp: 'Abrir en WhatsApp',
  seeClient: 'Ver ficha',
  inbound: 'Escribió',
  outbound: 'Respondió',
  quotedMessage: 'Respondiendo a',
  quotedUnavailable: 'Mensaje no disponible',
  today: 'Hoy',
  yesterday: 'Ayer',
  justNow: 'Ahora',
  messageKind: {
    audio: 'Audio',
    image: 'Imagen',
    other: 'Archivo',
    text: 'Mensaje'
  } as Record<string, string>,
  state: {
    [ConversationAttentionStateEnum.AI_ACTIVE]: 'Atiende el asistente',
    [ConversationAttentionStateEnum.WAITING_HUMAN]: 'Espera a una persona',
    [ConversationAttentionStateEnum.HUMAN_ATTENDING]: 'Atiende una persona'
  } as Record<ConversationAttentionStateEnum, string>,
  pause: 'Pausar asistente',
  resume: 'Reactivar asistente',
  paused: 'Pausamos el asistente en esta conversación.',
  resumed: 'El asistente vuelve a atender esta conversación.',
  composer: {
    label: 'Tu respuesta',
    placeholder: 'Escribí tu respuesta…',
    send: 'Enviar',
    sending: 'Enviando…',
    sent: 'Enviamos tu mensaje.',
    hintActive:
      'Al enviar, el asistente deja de responder en esta conversación hasta que lo reactives.',
    hintPaused: 'El asistente está en pausa: este mensaje sale como persona.'
  }
}

/** Dot color per attention state; text always travels with it. */
export const ATTENTION_DOT: Record<ConversationAttentionStateEnum, string> = {
  [ConversationAttentionStateEnum.AI_ACTIVE]: 'bg-success',
  [ConversationAttentionStateEnum.WAITING_HUMAN]: 'bg-warning',
  [ConversationAttentionStateEnum.HUMAN_ATTENDING]: 'bg-primary'
}
