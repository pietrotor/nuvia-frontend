import {
  Button,
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogSizeEnum,
  DialogTitle,
  Label,
  Textarea
} from 'design-system-eduno'
import { useState } from 'react'

import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'

import type { IConfirmDialogProps } from './types'

const REASON_FIELD_ID = 'confirm-dialog-reason'

/**
 * Shared confirmation for irreversible actions across the panel. The caller names the
 * question and the confirm label; adding an action means adding a row of copy, not another
 * dialog.
 */
export const ConfirmDialog = ({
  isOpen,
  question,
  confirmLabel,
  variant,
  isPending,
  asksForReason = false,
  onConfirm,
  onClose
}: IConfirmDialogProps) => {
  const [reason, setReason] = useState('')

  const finishClose = () => {
    setReason('')
    onClose()
  }

  const overlay = useAnimatedOverlay({
    isOpen,
    onClose: finishClose
  })

  return (
    <Dialog
      isOpen={overlay.isOpen}
      onClose={overlay.close}
      size={DialogSizeEnum.MD}
      aria-describedby={undefined}
    >
      <DialogHeader>
        <DialogTitle>{question}</DialogTitle>
      </DialogHeader>

      {asksForReason && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={REASON_FIELD_ID}>Motivo (opcional)</Label>
          <Textarea
            id={REASON_FIELD_ID}
            value={reason}
            onChange={event => setReason(event.target.value)}
            placeholder="Se enfermó, pidió cambiar de día…"
            rows={3}
          />
        </div>
      )}

      <DialogFooter className="gap-2">
        <Button variant="outline" onClick={overlay.close} disabled={isPending}>
          Volver
        </Button>
        <Button
          variant={variant}
          isLoading={isPending}
          disabled={isPending}
          onClick={() => onConfirm(reason.trim() || undefined)}
        >
          {confirmLabel}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
