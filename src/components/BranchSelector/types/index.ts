export interface IBranchSelectorOption {
  id: string
  name: string
}

export interface IBranchSelectorProps {
  branches: IBranchSelectorOption[]
  /** Null selects the "every branch" option, which only exists when `allLabel` is given. */
  value: string | null
  onChange: (branchId: string | null) => void
  /** Adds the aggregate option at the top; omit it when the screen needs one branch. */
  allLabel?: string
  ariaLabel?: string
  placeholder?: string
  className?: string
}
