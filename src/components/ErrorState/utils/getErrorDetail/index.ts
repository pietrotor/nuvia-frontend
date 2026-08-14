/**
 * The technical text shown only while developing: the stack when there is one, and
 * something readable when what was thrown is not an `Error`.
 */
export const getErrorDetail = (error: unknown): string => {
  if (error instanceof Error) {
    return error.stack ?? `${error.name}: ${error.message}`
  }

  return String(error)
}
