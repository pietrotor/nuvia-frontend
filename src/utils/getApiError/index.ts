import { AxiosError } from 'axios'

/** Every error the API answers has this shape, built by its exception filter. */
interface IApiErrorBody {
  statusCode: number
  code: string
  message: string
  details?: string[]
}

export interface IApiError {
  /** Stable identifier to branch on. Never branch on the message. */
  code: string | null
  /** Already translated by the API: it is shown to the user as it comes. */
  message: string
}

const FALLBACK_MESSAGE = 'Algo salió mal. Volvé a intentar en un momento.'

/**
 * Reads the error the API sent. The message is written and translated on the server, so
 * the panel shows it verbatim and only uses the code to decide what to do.
 */
export const getApiError = (error: unknown): IApiError => {
  const body = (error as AxiosError<IApiErrorBody>)?.response?.data

  if (!body?.message) return { code: body?.code ?? null, message: FALLBACK_MESSAGE }

  return { code: body.code ?? null, message: body.message }
}
