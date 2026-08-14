export interface IClient {
  id: string
  name: string
  // E.164, the same shape WhatsApp uses.
  phoneE164: string
  email?: string | null
  birthDate?: string | null
  identificationType?: string | null
  identificationNumber?: string | null
  address?: string | null
  notes?: string | null
}

export interface ICreateClientPayload {
  name: string
  phoneE164: string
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
  phoneE164: string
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
