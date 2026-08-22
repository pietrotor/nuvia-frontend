export interface IClient {
  id: string
  name: string | null
  // E.164, the same shape WhatsApp uses. Null for attendees booked without a phone.
  phoneE164: string | null
  /** WhatsApp pushName only — never the confirmed name. */
  whatsappProfileName?: string | null
  email?: string | null
  birthDate?: string | null
  identificationType?: string | null
  identificationNumber?: string | null
  address?: string | null
  notes?: string | null
}

export interface ICreateClientPayload {
  name: string
  phoneE164?: string | null
  email?: string | null
  birthDate?: string | null
  identificationType?: string | null
  identificationNumber?: string | null
  address?: string | null
  notes?: string | null
}

export type TUpdateClientPayload = Partial<ICreateClientPayload>

export interface IClientFormValues {
  name: string
  phoneE164: string | null | null
  email: string
  birthDate: string
  identificationType: string
  identificationNumber: string
  address: string
  notes: string
}

export interface IClientsParams {
  search?: string
  limit: number
  offset: number
}
