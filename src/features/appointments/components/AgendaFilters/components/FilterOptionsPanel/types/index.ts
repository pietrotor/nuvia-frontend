export interface IFilterOption {
  id: string
  label: string
  /** Secondary line that tells apart options with similar names. */
  hint?: string
  /** Rendered as a professional avatar when present. */
  avatarUrl?: string | null
}

export interface IFilterOptionsPanelProps {
  title: string
  options: IFilterOption[]
  selectedIds: string[]
  onChange: (ids: string[]) => void
  /** Shown under the title while nothing is selected: the dimension is unrestricted. */
  allLabel: string
  searchPlaceholder: string
  emptyLabel: string
  /** Avatars only make sense for people, so the panel asks for them explicitly. */
  showAvatars?: boolean
}
