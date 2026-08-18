import type { ReactNode } from 'react'

export interface ICollapsibleSectionProps {
  title: string
  hint?: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}
