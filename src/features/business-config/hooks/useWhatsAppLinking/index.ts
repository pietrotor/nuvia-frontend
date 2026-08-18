import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useRef, useState } from 'react'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { BUSINESS_CONFIG_COPY } from '../../constants'
import {
  getWhatsAppStatus,
  useCreateWhatsAppSession,
  useDisconnectWhatsAppSession,
  useWhatsAppQr,
  useWhatsAppStatus,
  WHATSAPP_SESSION_STATUS_KEY
} from '../../services'
import type { IWhatsAppSessionQr } from '../../types'
import {
  ALREADY_CONNECTED,
  QR_REFRESH_MS,
  STATUS_POLL_OFFLINE_MS,
  STATUS_POLL_PAIRING_MS
} from './constants'
import type {
  IUseWhatsAppLinkingOptions,
  TWhatsAppLinkPhase
} from './types'

/**
 * Owns the link/unlink flow for the WhatsApp settings section.
 *
 * Critical: never request a QR unless the owner asked (startLink / refreshQr) and
 * status says the socket is not open. Opening the section only polls GET /status.
 */
export const useWhatsAppLinking = ({
  enabled = true
}: IUseWhatsAppLinkingOptions = {}) => {
  const queryClient = useQueryClient()
  const { addSuccessNotification, addErrorNotification } = useNotifications()

  // True only while the owner asked to pair; derived phase drops it when connected
  // so we never sync pairing → false via an effect.
  const [linkAttempt, setLinkAttempt] = useState(false)
  const [qr, setQr] = useState<IWhatsAppSessionQr | null>(null)

  // Set in event handlers when the owner starts a link; cleared after the toast.
  const awaitedConnectRef = useRef(false)

  const statusQuery = useWhatsAppStatus({
    config: {
      enabled,
      staleTime: 0,
      refetchInterval: query => {
        if (!enabled) return false
        const data = query.state.data
        if (linkAttempt && data?.connected !== true) {
          return STATUS_POLL_PAIRING_MS
        }
        if (data?.configured && !data.connected) return STATUS_POLL_OFFLINE_MS
        return false
      }
    }
  })

  const createSession = useCreateWhatsAppSession()
  const refreshQrMutation = useWhatsAppQr()
  const disconnectSession = useDisconnectWhatsAppSession()

  const connected = statusQuery.data?.connected === true
  const configured = statusQuery.data?.configured === true

  const phase: TWhatsAppLinkPhase = connected
    ? 'connected'
    : linkAttempt
      ? 'pairing'
      : 'idle'

  const activeQr = phase === 'pairing' ? qr : null

  useEffect(() => {
    if (!enabled || !connected || !awaitedConnectRef.current) return
    awaitedConnectRef.current = false
    addSuccessNotification(BUSINESS_CONFIG_COPY.whatsappLink.connectedToast)
    void queryClient.invalidateQueries({ queryKey: ['business-config'] })
  }, [enabled, connected, addSuccessNotification, queryClient])

  const applyQr = useCallback((next: IWhatsAppSessionQr) => {
    setQr(next)
    setLinkAttempt(true)
  }, [])

  const clearPairing = useCallback(() => {
    setLinkAttempt(false)
    setQr(null)
  }, [])

  const handleAlreadyConnected = useCallback(async () => {
    clearPairing()
    awaitedConnectRef.current = true
    await queryClient.invalidateQueries({ queryKey: WHATSAPP_SESSION_STATUS_KEY })
  }, [clearPairing, queryClient])

  const startLink = useCallback(async () => {
    if (!enabled || connected || createSession.isPending) return
    try {
      awaitedConnectRef.current = true
      const next = await createSession.mutateAsync(undefined as never)
      applyQr(next)
      await queryClient.invalidateQueries({
        queryKey: WHATSAPP_SESSION_STATUS_KEY
      })
    } catch (error) {
      const apiError = getApiError(error)
      if (apiError.code === ALREADY_CONNECTED) {
        await handleAlreadyConnected()
        return
      }
      awaitedConnectRef.current = false
      addErrorNotification(apiError.message)
      clearPairing()
    }
  }, [
    enabled,
    connected,
    createSession,
    applyQr,
    queryClient,
    handleAlreadyConnected,
    addErrorNotification,
    clearPairing
  ])

  const refreshQr = useCallback(async () => {
    if (!enabled || connected || refreshQrMutation.isPending) return
    try {
      const latest = await getWhatsAppStatus()
      queryClient.setQueryData(WHATSAPP_SESSION_STATUS_KEY, latest)
      if (latest.connected) {
        awaitedConnectRef.current = true
        clearPairing()
        return
      }
      const next = await refreshQrMutation.mutateAsync(undefined as never)
      applyQr(next)
    } catch (error) {
      const apiError = getApiError(error)
      if (apiError.code === ALREADY_CONNECTED) {
        await handleAlreadyConnected()
        return
      }
      addErrorNotification(apiError.message)
    }
  }, [
    enabled,
    connected,
    refreshQrMutation,
    queryClient,
    applyQr,
    handleAlreadyConnected,
    addErrorNotification,
    clearPairing
  ])

  useEffect(() => {
    if (!enabled || phase !== 'pairing') return

    const timer = window.setInterval(() => {
      void refreshQr()
    }, QR_REFRESH_MS)

    return () => window.clearInterval(timer)
  }, [enabled, phase, refreshQr])

  const disconnect = useCallback(async () => {
    try {
      awaitedConnectRef.current = false
      await disconnectSession.mutateAsync(undefined as never)
      clearPairing()
      addSuccessNotification(BUSINESS_CONFIG_COPY.whatsappLink.disconnectedToast)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }, [
    disconnectSession,
    addSuccessNotification,
    addErrorNotification,
    clearPairing
  ])

  const cancelPairing = useCallback(() => {
    awaitedConnectRef.current = false
    clearPairing()
  }, [clearPairing])

  return {
    phase,
    qr: activeQr,
    status: statusQuery.data,
    configured,
    connected,
    isStatusLoading: statusQuery.isLoading,
    isStatusError: statusQuery.isError,
    statusErrorMessage: statusQuery.error
      ? getApiError(statusQuery.error).message
      : null,
    refetchStatus: () => void statusQuery.refetch(),
    isStarting: createSession.isPending,
    isRefreshingQr: refreshQrMutation.isPending,
    isDisconnecting: disconnectSession.isPending,
    startLink,
    refreshQr,
    cancelPairing,
    disconnect
  }
}
