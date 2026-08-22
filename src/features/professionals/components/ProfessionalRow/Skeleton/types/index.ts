export interface IProfessionalRowSkeletonProps {
  /** Staggers the pulse so the roster does not breathe as one block. */
  delayMs?: number
  /** Has to match the roster template, or the columns jump when the data lands. */
  showBranches?: boolean
}
