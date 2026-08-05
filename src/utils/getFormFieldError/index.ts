import { get } from 'react-hook-form'

function getFormFieldError(
  object: unknown,
  path?: string | null
  //   defaultValue?: unknown
):
  | ({
      message?: string
    } | null)
  | undefined {
  return get(object, path)
}

export { getFormFieldError }
