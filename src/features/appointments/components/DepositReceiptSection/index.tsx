import {
  Alert,
  Button,
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogSizeEnum,
  DialogTitle,
  Eye,
  HandCoins,
  ImageIcon
} from 'design-system-eduno'
import { useRef, useState } from 'react'

import { useAuthenticatedImageQuery } from '@/hooks/useAuthenticatedImage'
import { useNotifications } from '@/hooks/useNotifications'
import { cn } from '@/utils/cn'
import { formatMoney } from '@/utils/formatMoney'
import { getApiError } from '@/utils/getApiError'

import {
  DEPOSIT_RECEIPT_COPY,
  pendingDepositLabel
} from '../../constants'
import {
  AppointmentStatusEnum,
  type IAppointment
} from '../../types'
import { useUploadDepositReceipt } from '../../services/useUploadDepositReceipt'
import { useVerifyDeposit } from '../../services/useVerifyDeposit'
import { ConfirmActionDialog } from '../ConfirmActionDialog'

const RECEIPT_MAX_SIZE_BYTES = 10 * 1024 * 1024
const RECEIPT_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp'])

interface IDepositReceiptSectionProps {
  appointment: IAppointment
}

export const DepositReceiptSection = ({
  appointment
}: IDepositReceiptSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [isVerifyOpen, setIsVerifyOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageUrl =
    appointment.hasDepositReceipt && appointment.depositReceiptReceivedAt
      ? `/api/v1/appointments/${appointment.id}/deposit-receipt/image?v=${encodeURIComponent(appointment.depositReceiptReceivedAt)}`
      : null
  const image = useAuthenticatedImageQuery(imageUrl)
  const imageSrc = image.src
  const upload = useUploadDepositReceipt({
    config: {
      onSuccess: () =>
        addSuccessNotification(DEPOSIT_RECEIPT_COPY.uploadSuccess),
      onError: error => addErrorNotification(getApiError(error).message)
    }
  })
  const verify = useVerifyDeposit({
    config: {
      onSuccess: () => {
        setIsVerifyOpen(false)
        addSuccessNotification(DEPOSIT_RECEIPT_COPY.verifySuccess)
      },
      onError: error => addErrorNotification(getApiError(error).message)
    }
  })
  const isPending =
    appointment.status === AppointmentStatusEnum.PENDING_DEPOSIT
  const statusLabel = isPending
    ? pendingDepositLabel(appointment.hasDepositReceipt)
    : DEPOSIT_RECEIPT_COPY.verified

  const onFilesSelected = (files: File[]) => {
    const file = files[0]
    if (!file) return
    if (
      file.size > RECEIPT_MAX_SIZE_BYTES ||
      !RECEIPT_MIME_TYPES.has(file.type)
    ) {
      addErrorNotification(DEPOSIT_RECEIPT_COPY.invalidFile)
      return
    }
    upload.mutate({
      appointmentId: appointment.id,
      file,
      previousImageUrl: imageUrl
    })
  }

  return (
    <>
      <section className="flex flex-col gap-4 border-t border-border pt-4">
        <div className="flex items-start gap-3">
          <HandCoins
            aria-hidden
            className="mt-0.5 size-4 text-muted-foreground"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                {DEPOSIT_RECEIPT_COPY.title}
              </h3>
              <span
                className={cn(
                  'rounded-full px-2.5 py-1 text-xs font-semibold',
                  isPending
                    ? 'bg-warning/15 text-foreground'
                    : 'bg-success/15 text-foreground'
                )}
              >
                {statusLabel}
              </span>
            </div>
            {appointment.depositAmount && (
              <p className="mt-1 text-sm text-muted-foreground">
                {DEPOSIT_RECEIPT_COPY.amount}:{' '}
                <span className="font-medium tabular-nums text-foreground">
                  {formatMoney(appointment.depositAmount)}
                </span>
              </p>
            )}
          </div>
        </div>

        {appointment.hasDepositReceipt ? (
          <div className="flex flex-col gap-3 rounded-lg bg-muted/40 p-3">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={DEPOSIT_RECEIPT_COPY.receiptAlt}
                className="aspect-[4/3] w-full rounded-md object-contain ring-1 ring-inset ring-border"
              />
            ) : image.isLoading ? (
              <div
                className="flex aspect-[4/3] items-center justify-center rounded-md bg-muted"
                aria-label={DEPOSIT_RECEIPT_COPY.loading}
              >
                <ImageIcon
                  aria-hidden
                  className="size-6 text-muted-foreground"
                />
              </div>
            ) : (
              <Alert variant="destructive">
                <div className="flex flex-col gap-2">
                  <span>{DEPOSIT_RECEIPT_COPY.loadError}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void image.retry()}
                  >
                    {DEPOSIT_RECEIPT_COPY.retry}
                  </Button>
                </div>
              </Alert>
            )}
            <Button
              variant="outline"
              size="sm"
              disabled={!imageSrc}
              onClick={() => setIsPreviewOpen(true)}
              fullWidth
            >
              <Eye aria-hidden className="size-4" />
              {DEPOSIT_RECEIPT_COPY.openReceipt}
            </Button>
          </div>
        ) : (
          <p className="text-pretty text-sm text-muted-foreground">
            {DEPOSIT_RECEIPT_COPY.noReceipt}
          </p>
        )}

        {isPending && (
          <div className="flex flex-col gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={event => {
                onFilesSelected(Array.from(event.target.files ?? []))
                event.target.value = ''
              }}
            />
            <Button
              type="button"
              variant="outline"
              isLoading={upload.isPending}
              disabled={upload.isPending || verify.isPending}
              onClick={() => fileInputRef.current?.click()}
              fullWidth
            >
              {upload.isPending
                ? DEPOSIT_RECEIPT_COPY.uploading
                : appointment.hasDepositReceipt
                  ? DEPOSIT_RECEIPT_COPY.replace
                  : DEPOSIT_RECEIPT_COPY.upload}
            </Button>
            <p className="text-xs text-muted-foreground">
              {DEPOSIT_RECEIPT_COPY.uploadDescription}
            </p>
            <Button
              isLoading={verify.isPending}
              disabled={upload.isPending || verify.isPending}
              onClick={() => setIsVerifyOpen(true)}
              fullWidth
            >
              {appointment.hasDepositReceipt
                ? DEPOSIT_RECEIPT_COPY.verify
                : DEPOSIT_RECEIPT_COPY.verifyWithoutReceipt}
            </Button>
          </div>
        )}
      </section>

      <ConfirmActionDialog
        isOpen={isVerifyOpen}
        question={
          appointment.hasDepositReceipt
            ? DEPOSIT_RECEIPT_COPY.verifyQuestion
            : DEPOSIT_RECEIPT_COPY.verifyQuestionWithoutReceipt
        }
        confirmLabel={
          appointment.hasDepositReceipt
            ? DEPOSIT_RECEIPT_COPY.verify
            : DEPOSIT_RECEIPT_COPY.verifyWithoutReceipt
        }
        variant="default"
        isPending={verify.isPending}
        onConfirm={() => verify.mutate(appointment.id)}
        onClose={() => setIsVerifyOpen(false)}
      />

      <Dialog
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        size={DialogSizeEnum.LG}
        aria-describedby={undefined}
      >
        <DialogHeader>
          <DialogTitle>{DEPOSIT_RECEIPT_COPY.receiptDialogTitle}</DialogTitle>
        </DialogHeader>
        {imageSrc && (
          <img
            src={imageSrc}
            alt={DEPOSIT_RECEIPT_COPY.receiptAlt}
            className="max-h-[70dvh] w-full rounded-md object-contain"
          />
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsPreviewOpen(false)}>
            {DEPOSIT_RECEIPT_COPY.close}
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  )
}
