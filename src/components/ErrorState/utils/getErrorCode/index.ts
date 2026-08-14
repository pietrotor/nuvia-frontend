const CODE_PREFIX = 'NX'
const CODE_LENGTH = 6
const HASH_FACTOR = 31

/**
 * Short code the receptionist can read out over WhatsApp. The same crash always produces
 * the same code, so two reports of one bug are recognisable without a stack trace.
 *
 * @param error whatever was thrown, which is not always an `Error`
 * @returns a code like `NX-4KZ9QF`
 */
export const getErrorCode = (error: unknown): string => {
  const signature =
    error instanceof Error ? `${error.name}: ${error.message}` : String(error)

  let hash = 0

  for (let index = 0; index < signature.length; index += 1) {
    hash = (hash * HASH_FACTOR + signature.charCodeAt(index)) | 0
  }

  const digest = Math.abs(hash)
    .toString(36)
    .toUpperCase()
    .padStart(CODE_LENGTH, '0')
    .slice(-CODE_LENGTH)

  return `${CODE_PREFIX}-${digest}`
}
