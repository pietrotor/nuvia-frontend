import {
  AlertTriangle,
  Badge,
  Button,
  CalendarDays,
  Skeleton
} from 'design-system-eduno'
import { useState } from 'react'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { DetailPanel } from '@/components/DetailPanel'
import { useAuthStore } from '@/features/auth/store'
import { UserRoleEnum } from '@/features/auth/types'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { PROFESSIONALS_COPY } from '../../constants'
import {
  useDisconnectProfessionalCalendarConnection,
  useProfessionalCalendarConnection,
  useStartProfessionalCalendarConnection
} from '../../services'
import type { IProfessionalCalendarConnectionPanelProps } from './types'

/**
 * Where the appointments of one professional are copied to. The connection happens at
 * Google: the button sends the browser there and Google returns to this same page with
 * `?calendar=` (see `useCalendarReturnNotice`).
 */
export const ProfessionalCalendarPanel = ({
  professionalId
}: IProfessionalCalendarConnectionPanelProps) => {
  const copy = PROFESSIONALS_COPY.detail.calendar
  const canWrite = useAuthStore(state => state.hasRole(UserRoleEnum.OWNER))
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const query = useProfessionalCalendarConnection({ id: professionalId })
  const start = useStartProfessionalCalendarConnection()
  const disconnect = useDisconnectProfessionalCalendarConnection()
  const [confirmDisconnect, setConfirmDisconnect] = useState(false)

  const connection = query.data?.connected ? query.data : null
  const needsReconnect = connection?.status === 'reauth_required'
  // Keep the button busy after the answer too: the browser is already leaving.
  const isRedirecting = start.isPending || start.isSuccess

  const onConnect = async () => {
    try {
      const { authorizationUrl } = await start.mutateAsync(professionalId)
      window.location.assign(authorizationUrl)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  const onDisconnect = async () => {
    try {
      await disconnect.mutateAsync(professionalId)
      setConfirmDisconnect(false)
      addSuccessNotification(copy.disconnected)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  const renderBody = () => {
    if (query.isLoading) {
      return (
        <div aria-busy="true">
          <span className="sr-only">{copy.loading}</span>
          <Skeleton className="h-10 w-full" aria-hidden />
        </div>
      )
    }

    if (query.error) {
      return (
        <div className="flex flex-col items-start gap-3">
          <p className="text-pretty text-sm text-muted-foreground">
            {copy.loadError}
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => void query.refetch()}
          >
            {PROFESSIONALS_COPY.retry}
          </Button>
        </div>
      )
    }

    if (!connection) {
      return (
        <div className="flex flex-col items-start gap-3">
          <p className="text-pretty text-sm text-muted-foreground">
            {copy.none}
          </p>
          {canWrite ? (
            <Button
              size="sm"
              variant="outline"
              disabled={isRedirecting}
              isLoading={isRedirecting}
              onClick={() => void onConnect()}
            >
              <CalendarDays className="size-4" />
              {copy.connect}
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">{copy.readOnlyHint}</p>
          )}
        </div>
      )
    }

    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
          >
            <CalendarDays className="size-4" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
            <p className="w-full min-w-0 truncate text-sm font-medium text-foreground">
              {connection.accountEmail}
            </p>
            {needsReconnect ? (
              <Badge variant="warning">{copy.needsReconnect}</Badge>
            ) : (
              <Badge variant="success">{copy.active}</Badge>
            )}
          </div>
        </div>

        {needsReconnect ? (
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <AlertTriangle
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-warning"
            />
            <p className="text-pretty">{copy.needsReconnectHint}</p>
          </div>
        ) : (
          <p className="text-pretty text-xs text-muted-foreground">
            {copy.oneWay}
          </p>
        )}

        {needsReconnect && canWrite ? (
          <div>
            <Button
              size="sm"
              disabled={isRedirecting}
              isLoading={isRedirecting}
              onClick={() => void onConnect()}
            >
              {copy.reconnect}
            </Button>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <DetailPanel
      title={copy.title}
      action={
        connection && canWrite ? (
          <Button
            size="sm"
            variant="ghost"
            className="-my-1.5 -mr-2"
            onClick={() => setConfirmDisconnect(true)}
          >
            {copy.disconnect}
          </Button>
        ) : null
      }
    >
      <div className="px-5 pb-5">{renderBody()}</div>

      <ConfirmDialog
        isOpen={confirmDisconnect}
        question={copy.disconnectQuestion}
        confirmLabel={copy.disconnectConfirm}
        variant="destructive"
        isPending={disconnect.isPending}
        onConfirm={() => void onDisconnect()}
        onClose={() => setConfirmDisconnect(false)}
      />
    </DetailPanel>
  )
}
