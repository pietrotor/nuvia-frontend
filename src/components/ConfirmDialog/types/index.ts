import type { IButtonProps } from 'design-system-eduno'

export interface IConfirmDialogProps {
  isOpen: boolean
  question: string
  confirmLabel: string
  variant: IButtonProps['variant']
  isPending: boolean
  asksForReason?: boolean
  onConfirm: (reason?: string) => void
  onClose: () => void
}
