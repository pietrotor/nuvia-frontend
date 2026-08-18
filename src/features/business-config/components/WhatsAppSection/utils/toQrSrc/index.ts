export const toQrSrc = (qrBase64?: string): string | null => {
  if (!qrBase64) return null

  return qrBase64.startsWith('data:')
    ? qrBase64
    : `data:image/png;base64,${qrBase64}`
}
