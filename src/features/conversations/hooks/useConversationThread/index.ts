import { useCallback, useMemo, useState } from 'react'

import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'

import { MESSAGES_PAGE_SIZE } from '../../constants'
import { useConversationMessages } from '../../services'
import { groupMessagesByDay } from '../../utils/groupMessagesByDay'

/**
 * Messages of one conversation. The API answers the newest `limit`, so reading further
 * back means asking for a larger messagesWindow; changing conversation starts over.
 */
export const useConversationThread = (conversationId: string | null) => {
  const timeZone = useBusinessTimezone()
  const [messagesWindow, setMessagesWindow] = useState({
    conversationId,
    limit: MESSAGES_PAGE_SIZE
  })
  const limit =
    messagesWindow.conversationId === conversationId ? messagesWindow.limit : MESSAGES_PAGE_SIZE

  const messagesQuery = useConversationMessages({
    params: conversationId ? { conversationId, limit } : null
  })

  const messages = useMemo(
    () => messagesQuery.data ?? [],
    [messagesQuery.data]
  )
  const groups = useMemo(
    () => groupMessagesByDay(messages, timeZone),
    [messages, timeZone]
  )

  const loadOlder = useCallback(
    () => setMessagesWindow({ conversationId, limit: limit + MESSAGES_PAGE_SIZE }),
    [conversationId, limit]
  )

  return {
    groups,
    messages,
    timeZone,
    // A full messagesWindow means there may be more before it.
    canLoadOlder: messages.length >= limit,
    isLoading: messagesQuery.isLoading,
    isError: messagesQuery.isError,
    isFetching: messagesQuery.isFetching,
    refetch: messagesQuery.refetch,
    loadOlder
  }
}
