import { useEffect } from 'react'

import { subscribeToEvents } from '@/lib/event-stream'

import { useInvalidateAgenda } from '../useInvalidateAgenda'

const AGENDA_CHANGED = 'agenda.changed'

/**
 * Keeps the agenda honest while it is open. The server only announces *that* something moved, so this
 * turns the announcement into a refetch through the same REST path the screen already uses.
 *
 * Also refetches on every reconnection: the bus delivers at most once, so an event published while this
 * client was away is simply gone, and asking again is what closes that gap.
 */
export const useAgendaLiveUpdates = (): void => {
  const invalidateAgenda = useInvalidateAgenda()

  useEffect(() => {
    return subscribeToEvents({
      onOpen: invalidateAgenda,
      onEvent: event => {
        if (event.event === AGENDA_CHANGED) invalidateAgenda()
      }
    })
  }, [invalidateAgenda])
}
