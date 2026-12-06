import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

import { useNotifications } from '@/hooks/useNotifications'

import { PROFESSIONALS_COPY } from '../../constants'

/**
 * Google sends the browser back with `?calendar=connected` or
 * `?calendar=error&reason=<code>`. Says what happened once and cleans the URL, so a
 * reload does not repeat the message.
 */
export const useCalendarReturnNotice = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryClient = useQueryClient()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const outcome = searchParams.get('calendar')
  const reason = searchParams.get('reason')

  useEffect(() => {
    if (outcome !== 'connected' && outcome !== 'error') return

    const copy = PROFESSIONALS_COPY.detail.calendar
    if (outcome === 'connected') {
      addSuccessNotification(copy.connected)
      void queryClient.invalidateQueries({ queryKey: ['professionals'] })
    } else {
      addErrorNotification(
        (reason && copy.errors[reason]) || copy.errors.fallback
      )
    }

    setSearchParams(
      current => {
        const next = new URLSearchParams(current)
        next.delete('calendar')
        next.delete('reason')
        return next
      },
      { replace: true }
    )
    // The toast helpers are recreated on every render and must not retrigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outcome, reason])
}
