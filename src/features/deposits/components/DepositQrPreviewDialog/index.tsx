import {
  Alert,
  Button,
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogSizeEnum,
  DialogTitle,
  Skeleton
} from 'design-system-eduno'

import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { useAuthenticatedImageQuery } from '@/hooks/useAuthenticatedImage'

import { DEPOSIT_QRS_COPY } from '../../constants'
import { toDepositQrImageUrl } from '../../utils/toDepositQrImageUrl'
import type { IDepositQrPreviewDialogProps } from './types'

export const DepositQrPreviewDialog = ({
  qr,
  onClose
}: IDepositQrPreviewDialogProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const image = useAuthenticatedImageQuery(toDepositQrImageUrl(qr.id))

  return (
    <Dialog
      isOpen={overlay.isOpen}
      onClose={overlay.close}
      size={DialogSizeEnum.LG}
      aria-describedby={undefined}
    >
      <DialogHeader>
        <DialogTitle>{DEPOSIT_QRS_COPY.imageDialogTitle(qr.label)}</DialogTitle>
      </DialogHeader>

      <div className="flex min-h-64 items-center justify-center rounded-lg bg-muted/40 p-4">
        {image.src ? (
          <img
            src={image.src}
            alt={DEPOSIT_QRS_COPY.imageAlt(qr.label)}
            className="max-h-[70dvh] max-w-full object-contain"
          />
        ) : image.isLoading ? (
          <Skeleton
            className="h-64 w-full rounded-lg"
            aria-label={DEPOSIT_QRS_COPY.imageLoading}
          />
        ) : (
          <Alert variant="destructive">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span>{DEPOSIT_QRS_COPY.imageLoadError}</span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => void image.retry()}
              >
                {DEPOSIT_QRS_COPY.retry}
              </Button>
            </div>
          </Alert>
        )}
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={overlay.close}>
          {DEPOSIT_QRS_COPY.close}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
