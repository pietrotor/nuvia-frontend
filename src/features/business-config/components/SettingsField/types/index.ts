import type { ReactNode } from 'react'

export interface ISettingsFieldProps {
  label: string
  hint?: string
  error?: string
  /** Id of the single input this label belongs to. */
  htmlFor?: string
  /** Set instead of `htmlFor` when the control is a group of radios or chips. */
  labelId?: string
  children: ReactNode
}
