export const DEFAULT_VISIBLE_BRANCHES = 2
export const TOOLTIP_DELAY_MS = 200
export const BRANCH_SEPARATOR = ' · '

/** The icon is decorative, so the meaning has to be said out loud somewhere. */
export const BRANCH_TAG_COPY = {
  one: 'Sucursal:',
  many: 'Sucursales:'
} as const

/**
 * `meta` is belonging mentioned in passing, next to a name. `value` is belonging answering a
 * labelled column, where the icon already sits in the label and repeating it is noise.
 */
export const BRANCH_TAG_VARIANT = {
  meta: 'text-xs text-muted-foreground',
  value: 'text-sm text-foreground'
} as const
