import type { IClient } from '../../../types'

export interface IClientComboboxProps {
  /** The chosen client, or null while nothing is picked. */
  value: IClient | null
  onChange: (client: IClient) => void
  disabled?: boolean
  error?: string
  hasError?: boolean
}
