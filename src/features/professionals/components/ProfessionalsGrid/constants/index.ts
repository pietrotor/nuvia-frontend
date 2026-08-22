/**
 * The roster owns one quiet surface. Rows use the shared divider so the team reads as a
 * single operational list instead of a collection of equal-weight cards.
 */
export const ROSTER =
  'overflow-hidden rounded-lg bg-card shadow-surface divide-y divide-border/70 2xl:grid 2xl:gap-x-5'

/**
 * One template for the whole list, inherited row by row through `subgrid`: a row with two
 * actions and a row with one still line up. The branch track only exists while the roster
 * is showing every branch — inside one branch the answer never changes.
 */
export const ROSTER_COLUMNS =
  '2xl:grid-cols-[minmax(14rem,1.7fr)_minmax(9rem,0.9fr)_minmax(11rem,1fr)_16rem]'

export const ROSTER_COLUMNS_WITH_BRANCHES =
  '2xl:grid-cols-[minmax(13rem,1.5fr)_minmax(8rem,0.8fr)_minmax(9rem,0.9fr)_minmax(11rem,1fr)_16rem]'

export const ROSTER_ROW = '2xl:col-span-full 2xl:grid 2xl:grid-cols-subgrid'

export const SKELETON_CARDS = 3
