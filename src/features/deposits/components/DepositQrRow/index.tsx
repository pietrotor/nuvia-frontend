import {
  Badge,
  Button,
  Check,
  Eye,
  ImageOff,
  RotateCcw,
  Skeleton,
  Trash2
} from 'design-system-eduno'

import { useAuthenticatedImageQuery } from '@/hooks/useAuthenticatedImage'

import { DEPOSIT_QRS_COPY } from '../../constants'
import { toDepositQrImageUrl } from '../../utils/toDepositQrImageUrl'
import type { IDepositQrRowProps } from './types'

export const DepositQrRow = ({
  qr,
  isPending,
  onView,
  onMakeDefault,
  onRestore,
  onArchive
}: IDepositQrRowProps) => {
  const image = useAuthenticatedImageQuery(toDepositQrImageUrl(qr.id))

  return (
    <li className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-center sm:gap-x-4">
      <div className="flex aspect-square size-20 items-center justify-center overflow-hidden rounded-lg bg-muted/40">
        {image.src ? (
          <img
            src={image.src}
            alt=""
            className="size-full object-contain"
          />
        ) : image.isLoading ? (
          <Skeleton className="size-full rounded-lg" />
        ) : (
          <ImageOff
            className="size-7 text-muted-foreground/60"
            aria-label={DEPOSIT_QRS_COPY.imageLoadError}
          />
        )}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate font-medium">{qr.label}</p>
          {qr.isDefault ? (
            <Badge variant="success">{DEPOSIT_QRS_COPY.defaultBadge}</Badge>
          ) : null}
          {!qr.isActive ? (
            <Badge variant="secondary">{DEPOSIT_QRS_COPY.archivedBadge}</Badge>
          ) : null}
        </div>

        <div className="mt-2 flex flex-wrap gap-1">
          <Button
            size="sm"
            variant="ghost"
            className="min-h-11"
            onClick={() => onView(qr)}
          >
            <Eye className="mr-2 size-4" aria-hidden="true" />
            {DEPOSIT_QRS_COPY.view}
          </Button>

          {qr.isActive && !qr.isDefault ? (
            <Button
              size="sm"
              variant="ghost"
              className="min-h-11"
              disabled={isPending}
              onClick={() => onMakeDefault(qr)}
            >
              <Check className="mr-2 size-4" aria-hidden="true" />
              {DEPOSIT_QRS_COPY.makeDefault}
            </Button>
          ) : null}

          {!qr.isActive ? (
            <Button
              size="sm"
              variant="ghost"
              className="min-h-11"
              disabled={isPending}
              onClick={() => onRestore(qr)}
            >
              <RotateCcw className="mr-2 size-4" aria-hidden="true" />
              {DEPOSIT_QRS_COPY.restore}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              className="min-h-11 text-destructive hover:text-destructive"
              disabled={isPending}
              onClick={() => onArchive(qr)}
            >
              <Trash2 className="mr-2 size-4" aria-hidden="true" />
              {DEPOSIT_QRS_COPY.archive}
            </Button>
          )}
        </div>
      </div>
    </li>
  )
}
