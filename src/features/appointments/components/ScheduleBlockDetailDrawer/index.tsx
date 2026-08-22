import {
  Button,
  CalendarDays,
  Clock,
  Input,
  User
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useState } from 'react'

import { DrawerLayerId, StackedDrawer } from '@/components'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { SCHEDULE_BLOCK_MESSAGES, SCHEDULE_BLOCK_REASONS } from '../../constants'
import { useUpdateScheduleBlock } from '../../services/useUpdateScheduleBlock'
import { ConfirmActionDialog } from '../ConfirmActionDialog'
import type { IScheduleBlockDetailDrawerProps } from './types'

/**
 * Reads and edits a block. Lifting one turns it off instead of deleting it, so the history
 * of the business still explains why that afternoon had no appointments.
 */
export const ScheduleBlockDetailDrawer = ({
  block,
  timeZone,
  onClose
}: IScheduleBlockDetailDrawerProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const overlay = useAnimatedOverlay({ onClose })

  const [reason, setReason] = useState(block.reason ?? '')
  const [isLifting, setIsLifting] = useState(false)

  const start = DateTime.fromISO(block.startsAt, { zone: timeZone }).setLocale(
    'es'
  )
  const end = DateTime.fromISO(block.endsAt, { zone: timeZone })

  const updateMutation = useUpdateScheduleBlock({
    config: {
      onError: error => addErrorNotification(getApiError(error).message)
    }
  })

  const save = () =>
    updateMutation.mutate(
      { id: block.id, reason: reason.trim() || null },
      {
        onSuccess: () => {
          addSuccessNotification(SCHEDULE_BLOCK_MESSAGES.updated)
          overlay.close()
        }
      }
    )

  const lift = () =>
    updateMutation.mutate(
      { id: block.id, isActive: false },
      {
        onSuccess: () => {
          addSuccessNotification(SCHEDULE_BLOCK_MESSAGES.lifted)
          setIsLifting(false)
          overlay.close()
        }
      }
    )

  const isPending = updateMutation.isPending
  const hasChangedReason = reason.trim() !== (block.reason ?? '')

  return (
    <>
      <StackedDrawer
        layerId={DrawerLayerId.ScheduleBlockDetail}
        open={overlay.isOpen}
        onOpenChange={open => !open && overlay.close()}
        title="Horario bloqueado"
        description={block.reason ?? 'Sin motivo anotado'}
        size="sm"
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 size-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Cuándo</p>
                <p className="text-sm font-medium text-foreground">
                  {start.toFormat("cccc d 'de' LLLL")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Horario</p>
                <p className="text-sm font-medium text-foreground">
                  {start.toFormat('HH:mm')} – {end.toFormat('HH:mm')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="mt-0.5 size-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">A quién afecta</p>
                <p className="text-sm font-medium text-foreground">
                  {block.professional?.name ?? 'Todo el negocio'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-border pt-4">
            <Input
              label="Motivo"
              value={reason}
              onChange={event => setReason(event.target.value)}
              placeholder="Almuerzo, feriado…"
              disabled={isPending}
            />

            <div className="flex flex-wrap gap-1.5">
              {SCHEDULE_BLOCK_REASONS.map(option => (
                <Button
                  key={option}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setReason(option)}
                  disabled={isPending}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-border pt-4">
            <Button
              disabled={!hasChangedReason || isPending}
              isLoading={isPending}
              onClick={save}
              fullWidth
            >
              Guardar el motivo
            </Button>
            <Button
              variant="destructive"
              disabled={isPending}
              onClick={() => setIsLifting(true)}
              fullWidth
            >
              Liberar el horario
            </Button>
          </div>
        </div>
      </StackedDrawer>

      <ConfirmActionDialog
        isOpen={isLifting}
        question={SCHEDULE_BLOCK_MESSAGES.liftQuestion}
        confirmLabel="Sí, liberar"
        variant="destructive"
        isPending={isPending}
        onConfirm={lift}
        onClose={() => setIsLifting(false)}
      />
    </>
  )
}
