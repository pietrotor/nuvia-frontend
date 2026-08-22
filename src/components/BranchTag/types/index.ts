import type { BRANCH_TAG_VARIANT } from '../constants'

export type TBranchTagVariant = keyof typeof BRANCH_TAG_VARIANT

export interface IBranchTagProps {
  /** Branch names, in the order they should be read. */
  names: string[]
  variant?: TBranchTagVariant
  /** Extra names collapse into a `+N` with the rest behind a tooltip. */
  maxVisible?: number
  /** What to say when the person belongs to no branch; nothing is rendered without it. */
  emptyLabel?: string
  className?: string
}
