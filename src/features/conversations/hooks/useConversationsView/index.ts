import { useCallback, useMemo, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

import {
  CONVERSATIONS_PAGE_SIZE,
  CONVERSATIONS_SEARCH_PARAMS
} from '../../constants'
import { useConversations } from '../../services'
import type { IConversation, TConversationFilter } from '../../types'

const { conversation: CONVERSATION_PARAM, filter: FILTER_PARAM } =
  CONVERSATIONS_SEARCH_PARAMS

/** Escalated conversations first; the API order (latest activity) holds inside each group. */
const attentionFirst = (conversations: IConversation[]): IConversation[] => [
  ...conversations.filter(conversation => conversation.needsAttention),
  ...conversations.filter(conversation => !conversation.needsAttention)
]

/**
 * The open conversation and the filter live in the URL: a link from a notification or a
 * reload lands on the same screen, and the phone's back button closes the thread.
 */
export const useConversationsView = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [limit, setLimit] = useState(CONVERSATIONS_PAGE_SIZE)

  const selectedId = searchParams.get(CONVERSATION_PARAM)
  const filter: TConversationFilter =
    searchParams.get(FILTER_PARAM) === 'attention' ? 'attention' : 'all'

  const conversationsQuery = useConversations({ params: { limit, offset: 0 } })
  const loaded = useMemo(
    () => conversationsQuery.data?.data ?? [],
    [conversationsQuery.data]
  )
  const total = conversationsQuery.data?.total ?? 0

  const attentionCount = useMemo(
    () => loaded.filter(conversation => conversation.needsAttention).length,
    [loaded]
  )

  const conversations = useMemo(
    () =>
      filter === 'attention'
        ? loaded.filter(conversation => conversation.needsAttention)
        : attentionFirst(loaded),
    [filter, loaded]
  )

  const selected = useMemo(
    () => loaded.find(conversation => conversation.id === selectedId) ?? null,
    [loaded, selectedId]
  )

  const selectConversation = useCallback(
    (id: string) => {
      setSearchParams(
        previous => {
          const next = new URLSearchParams(previous)
          next.set(CONVERSATION_PARAM, id)
          return next
        },
        // Switching between threads must not pile up history entries.
        { replace: Boolean(selectedId) }
      )
    },
    [selectedId, setSearchParams]
  )

  const clearSelection = useCallback(() => {
    // Opened from the list: going "back" is exactly what the user means.
    if (location.key !== 'default') {
      navigate(-1)
      return
    }
    setSearchParams(
      previous => {
        const next = new URLSearchParams(previous)
        next.delete(CONVERSATION_PARAM)
        return next
      },
      { replace: true }
    )
  }, [location.key, navigate, setSearchParams])

  const changeFilter = useCallback(
    (next: TConversationFilter) => {
      setSearchParams(
        previous => {
          const params = new URLSearchParams(previous)
          if (next === 'all') params.delete(FILTER_PARAM)
          else params.set(FILTER_PARAM, next)
          return params
        },
        { replace: true }
      )
    },
    [setSearchParams]
  )

  const loadMore = useCallback(
    () => setLimit(current => current + CONVERSATIONS_PAGE_SIZE),
    []
  )

  return {
    conversations,
    selected,
    selectedId,
    filter,
    attentionCount,
    isLoading: conversationsQuery.isLoading,
    isError: conversationsQuery.isError,
    isFetching: conversationsQuery.isFetching,
    isEmpty: !conversationsQuery.isLoading && total === 0,
    canLoadMore: loaded.length < total,
    refetch: conversationsQuery.refetch,
    selectConversation,
    clearSelection,
    changeFilter,
    loadMore
  }
}
