import type { IDepositQr } from '../../../types'

export interface IDepositQrRowProps {
  qr: IDepositQr
  isPending: boolean
  onView: (qr: IDepositQr) => void
  onMakeDefault: (qr: IDepositQr) => void
  onRestore: (qr: IDepositQr) => void
  onArchive: (qr: IDepositQr) => void
}
