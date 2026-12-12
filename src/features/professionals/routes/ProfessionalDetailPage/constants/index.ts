/** `summary` comes first: it is the default, and the one value never written to the URL. */
export const PROFESSIONAL_DETAIL_TABS = ['summary', 'settings'] as const

export const PROFESSIONAL_DETAIL_GRID = {
  page: 'flex max-w-6xl flex-col gap-6',
  columns: 'grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]',
  column: 'flex min-w-0 flex-col gap-6',
  settings: 'flex max-w-3xl flex-col gap-6'
} as const
