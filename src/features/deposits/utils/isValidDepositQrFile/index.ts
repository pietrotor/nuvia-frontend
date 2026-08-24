import {
  DEPOSIT_QR_MAX_SIZE_BYTES,
  DEPOSIT_QR_MIME_TYPES
} from '../../constants'

export const isValidDepositQrFile = (file: File): boolean =>
  file.size > 0 &&
  file.size <= DEPOSIT_QR_MAX_SIZE_BYTES &&
  DEPOSIT_QR_MIME_TYPES.has(file.type)
