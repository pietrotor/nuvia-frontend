/**
 * Makes an E.164 number readable in the panel without inventing a national format
 * the API does not own. Bolivia (+591, 8 digits after the country code) gets spaced
 * groups; everything else stays as stored.
 */
export const formatPhoneDisplay = (phoneE164: string): string => {
  const trimmed = phoneE164.trim()

  if (/^\+591\d{8}$/.test(trimmed)) {
    return `+591 ${trimmed.slice(4, 7)} ${trimmed.slice(7)}`
  }

  return trimmed
}
