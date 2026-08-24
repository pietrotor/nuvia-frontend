import type { IDepositQr } from '../../../types'

export interface IDepositQrPreviewDialogProps {
  qr: IDepositQr
  onClose: () => void
}
