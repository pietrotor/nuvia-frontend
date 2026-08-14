import type { ReactNode } from 'react'

export interface ISettingsPanelProps {
  title: string
  description?: string
  children: ReactNode
  /** Rendered inside the form, so the save bar can submit it. */
  footer?: ReactNode
  onSubmit?: () => void
}
