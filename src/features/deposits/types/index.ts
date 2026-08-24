export interface IDepositQr {
  id: string
  branchId: string | null
  label: string
  mimeType: string
  sizeBytes: number
  isDefault: boolean
  isActive: boolean
}

export interface IDepositQrsParams {
  branchId?: string
  includeArchived?: boolean
}

export interface IUploadDepositQrInput {
  branchId: string
  label: string
  file: File
}

export interface IUpdateDepositQrPayload {
  label?: string
  isDefault?: boolean
  isActive?: boolean
}

export interface IUpdateDepositQrInput {
  id: string
  branchId: string
  payload: IUpdateDepositQrPayload
}
