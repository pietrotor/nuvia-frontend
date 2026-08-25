import {
  Alert,
  Button,
  EmptyState,
  HandCoins,
  Plus,
  RefreshCw,
  Skeleton,
  Switch
} from 'design-system-eduno'
import { useState } from 'react'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { DetailSection } from '@/components/DetailSection'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { DEPOSIT_QRS_COPY } from '../../constants'
import { useDepositQrs, useUpdateDepositQr } from '../../services'
import type { IDepositQr } from '../../types'
import { DepositQrPreviewDialog } from '../DepositQrPreviewDialog'
import { DepositQrRow } from '../DepositQrRow'
import { DepositQrUploadDrawer } from '../DepositQrUploadDrawer'
import type { IBranchDepositQrsSectionProps } from './types'

const ARCHIVED_SWITCH_ID = 'show-archived-deposit-qrs'

export const BranchDepositQrsSection = ({
  branchId,
  branchName
}: IBranchDepositQrsSectionProps) => {
  const [showArchived, setShowArchived] = useState(false)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [previewQr, setPreviewQr] = useState<IDepositQr | null>(null)
  const [qrToArchive, setQrToArchive] = useState<IDepositQr | null>(null)
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const query = useDepositQrs({
    params: { branchId, includeArchived: showArchived }
  })
  const update = useUpdateDepositQr()
  const qrs = query.data ?? []

  const updateQr = (
    qr: IDepositQr,
    payload: { isDefault?: boolean; isActive?: boolean },
    successMessage: string,
    onSuccess?: () => void
  ) => {
    update.mutate(
      { id: qr.id, branchId, payload },
      {
        onSuccess: () => {
          addSuccessNotification(successMessage)
          onSuccess?.()
        },
        onError: error => addErrorNotification(getApiError(error).message)
      }
    )
  }

  const isQrPending = (qr: IDepositQr) =>
    update.isPending && update.variables?.id === qr.id

  return (
    <>
      <div className="flex max-w-3xl flex-col gap-8">
        <DetailSection
          title={DEPOSIT_QRS_COPY.title}
          count={query.data?.length}
          action={
            <Button
              size="sm"
              className="min-h-11"
              onClick={() => setIsUploadOpen(true)}
            >
              <Plus className="mr-2 size-4" aria-hidden="true" />
              {DEPOSIT_QRS_COPY.add}
            </Button>
          }
        >
          <p className="text-sm text-muted-foreground">
            {DEPOSIT_QRS_COPY.description(branchName)}
          </p>

          <div className="flex items-center justify-between gap-3 border-y border-border py-3">
            <label htmlFor={ARCHIVED_SWITCH_ID} className="text-sm font-medium">
              {DEPOSIT_QRS_COPY.showArchived}
            </label>
            <Switch
              id={ARCHIVED_SWITCH_ID}
              checked={showArchived}
              onCheckedChange={setShowArchived}
            />
          </div>

          {query.isLoading ? (
            <div
              className="flex flex-col divide-y divide-border"
              aria-label={DEPOSIT_QRS_COPY.loading}
            >
              {[0, 1, 2].map(index => (
                <div
                  key={index}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <Skeleton className="size-20 shrink-0 rounded-lg" />
                  <div className="flex flex-1 flex-col gap-3">
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-9 w-full max-w-sm" />
                  </div>
                </div>
              ))}
            </div>
          ) : query.isError ? (
            <Alert variant="destructive">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>{DEPOSIT_QRS_COPY.loadError}</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="min-h-11"
                  onClick={() => void query.refetch()}
                >
                  <RefreshCw className="mr-2 size-4" aria-hidden="true" />
                  {DEPOSIT_QRS_COPY.retry}
                </Button>
              </div>
            </Alert>
          ) : qrs.length === 0 ? (
            <EmptyState
              icon={<HandCoins aria-hidden="true" />}
              title={
                showArchived
                  ? DEPOSIT_QRS_COPY.emptyArchivedTitle
                  : DEPOSIT_QRS_COPY.emptyTitle
              }
              description={
                showArchived ? undefined : DEPOSIT_QRS_COPY.emptyDescription
              }
              action={
                !showArchived ? (
                  <Button
                    variant="outline"
                    className="min-h-11"
                    onClick={() => setIsUploadOpen(true)}
                  >
                    <Plus className="mr-2 size-4" aria-hidden="true" />
                    {DEPOSIT_QRS_COPY.add}
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <ul className="divide-y divide-border">
              {qrs.map(qr => (
                <DepositQrRow
                  key={qr.id}
                  qr={qr}
                  isPending={isQrPending(qr)}
                  onView={setPreviewQr}
                  onMakeDefault={selectedQr =>
                    updateQr(
                      selectedQr,
                      { isDefault: true },
                      DEPOSIT_QRS_COPY.defaultUpdated
                    )
                  }
                  onRestore={selectedQr =>
                    updateQr(
                      selectedQr,
                      { isActive: true },
                      DEPOSIT_QRS_COPY.restored
                    )
                  }
                  onArchive={setQrToArchive}
                />
              ))}
            </ul>
          )}
        </DetailSection>
      </div>

      {isUploadOpen ? (
        <DepositQrUploadDrawer
          branchId={branchId}
          branchName={branchName}
          onClose={() => setIsUploadOpen(false)}
        />
      ) : null}

      {previewQr ? (
        <DepositQrPreviewDialog
          qr={previewQr}
          onClose={() => setPreviewQr(null)}
        />
      ) : null}

      <ConfirmDialog
        isOpen={Boolean(qrToArchive)}
        question={
          qrToArchive ? DEPOSIT_QRS_COPY.archiveQuestion(qrToArchive.label) : ''
        }
        confirmLabel={DEPOSIT_QRS_COPY.archiveConfirm}
        variant="destructive"
        isPending={Boolean(qrToArchive && isQrPending(qrToArchive))}
        onConfirm={() => {
          if (!qrToArchive) return
          updateQr(
            qrToArchive,
            { isActive: false },
            DEPOSIT_QRS_COPY.archived,
            () => setQrToArchive(null)
          )
        }}
        onClose={() => setQrToArchive(null)}
      />
    </>
  )
}
