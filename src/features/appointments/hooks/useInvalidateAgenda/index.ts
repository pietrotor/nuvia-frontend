import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'

import { AGENDA_QUERY_KEYS } from '../../constants'

/**
 * Marks everything the agenda shows as stale. Mutations call it so the grid catches up
 * without waiting for the server event, which may take a moment or be lost on a
 * reconnection.
 */
export const useInvalidateAgenda = (): (() => void) => {
  const queryClient = useQueryClient()

  return useCallback(() => {
    AGENDA_QUERY_KEYS.forEach(queryKey => {
      void queryClient.invalidateQueries({ queryKey })
    })
  }, [queryClient])
}
