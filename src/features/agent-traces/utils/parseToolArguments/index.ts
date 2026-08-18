import type { IToolArgumentEntry } from './types'

/**
 * Tool arguments travel as a JSON string. Flat objects read much better as a key/value list
 * than as a code block; anything nested falls back to the raw payload.
 *
 * @returns the entries to render, or null when the payload is not a flat object.
 */
export const parseToolArguments = (
  args: string
): IToolArgumentEntry[] | null => {
  if (!args?.trim()) return []

  try {
    const parsed: unknown = JSON.parse(args)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null
    }

    return Object.entries(parsed as Record<string, unknown>).map(
      ([key, value]) => ({
        key,
        value:
          value === null || value === undefined
            ? '—'
            : typeof value === 'object'
              ? JSON.stringify(value)
              : String(value)
      })
    )
  } catch {
    return null
  }
}
