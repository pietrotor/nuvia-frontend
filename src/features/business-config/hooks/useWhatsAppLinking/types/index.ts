export type TWhatsAppLinkPhase = 'idle' | 'pairing' | 'connected'

export interface IUseWhatsAppLinkingOptions {
  // When false, status polling and QR refresh stop
  enabled?: boolean
}
