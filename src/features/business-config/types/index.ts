export enum AgentToneEnum {
  FORMAL = 'formal',
  WARM = 'warm'
}

export enum EmojiPolicyEnum {
  NONE = 'none',
  LIGHT = 'light',
  EXPRESSIVE = 'expressive'
}

export enum BusinessCategoryEnum {
  DEFAULT = 'default',
  ESTHETICS = 'esthetics',
  SPA = 'spa',
  BEAUTY = 'beauty',
  MEDICAL = 'medical'
}

export enum CurrencyCodeEnum {
  BOB = 'BOB',
  USD = 'USD'
}

export interface ICategoryLexicon {
  client: string
  clientPlural: string
  professional: string
  professionalPlural: string
  service: string
  servicePlural: string
  session: string
  sessionPlural: string
}

export interface ICurrency {
  code: CurrencyCodeEnum
  symbol: string
}

export type ClientReminderOffset = '24h' | '12h' | '2h' | '30m'

export interface IClientReminderPolicy {
  enabled: boolean
  offsets: ClientReminderOffset[]
  thankYouAfterVisit: boolean
}

export interface IBookingPolicy {
  minLeadTimeHours: number
  cancelRescheduleHours: number
  noShowMessage: string
}

export interface IAgentPolicy {
  handoffAutoResumeMinutes: number
  emojiPolicy: EmojiPolicyEnum
}

export interface IBusinessConfig {
  id: string
  slug: string
  agentName: string
  tone: AgentToneEnum
  businessCategory: BusinessCategoryEnum
  lexicon?: ICategoryLexicon
  currency: ICurrency
  countryCode: string
  logoUrl: string | null
  whatsappPhone: string | null
  bookingPolicy: IBookingPolicy
  agentPolicy: IAgentPolicy
  clientReminderPolicy?: IClientReminderPolicy
  faq: Record<string, string>
  /** One free-prose field about the business. The agent reads it as information, not instructions. */
  businessDescription: string | null
  whatsappConnected: boolean
}

export interface IUpdateBusinessConfigPayload {
  slug?: string
  agentName?: string
  tone?: AgentToneEnum
  currency?: CurrencyCodeEnum
  countryCode?: string
  logoUrl?: string | null
  whatsappPhone?: string | null
  bookingPolicy?: IBookingPolicy
  agentPolicy?: Partial<IAgentPolicy>
  clientReminderPolicy?: IClientReminderPolicy
  faq?: Record<string, string>
  businessDescription?: string | null
}

/** Shared by every editable settings section: they all patch the same business config. */
export interface ISettingsSectionProps {
  config: IBusinessConfig
}

/** One destination of the settings menu. The value travels in the URL. */
export enum SettingsSectionEnum {
  ASSISTANT = 'assistant',
  ANSWERS = 'answers',
  BOOKING = 'booking',
  WHATSAPP = 'whatsapp',
  BUSINESS = 'business',
  PLAN = 'plan'
}

export interface IAssistantFormValues {
  agentName: string
  tone: AgentToneEnum
  emojiPolicy: EmojiPolicyEnum
  handoffAutoResumeMinutes: number
}

export interface IFaqEntry {
  question: string
  answer: string
}

export interface IAnswersFormValues {
  entries: IFaqEntry[]
  businessDescription: string
}

export interface IBookingFormValues {
  minLeadTimeHours: number
  cancelRescheduleHours: number
  noShowMessage: string
  remindersEnabled: boolean
  reminderOffsets: ClientReminderOffset[]
  thankYouAfterVisit: boolean
}

export interface IWhatsAppFormValues {
  whatsappPhone: string | null
}

/** Live Evolution session status — not the DB identity flag on IBusinessConfig. */
export interface IWhatsAppSessionStatus {
  configured: boolean
  connected: boolean
  phoneNumber?: string
}

export interface IWhatsAppSessionQr {
  qrBase64?: string
  pairingCode?: string
}

export interface IBusinessFormValues {
  logoUrl: string
  currency: CurrencyCodeEnum
  countryCode: string
  slug: string
}
