/** Past this many, the names stop being a list and start being a wall of text. */
export const VISIBLE_SERVICES = 3

/**
 * Operational values share the same hierarchy so the eye can compare one professional
 * with the next without relearning the row.
 */
export const METRIC_LABEL = 'text-xs font-medium text-muted-foreground'

export const METRIC_VALUE =
  'mt-1 truncate text-lg font-semibold leading-6 tabular-nums'

/** The second fact of a cell: it explains the value above without competing with it. */
export const METRIC_SUB = 'mt-0.5 truncate text-xs text-muted-foreground'
