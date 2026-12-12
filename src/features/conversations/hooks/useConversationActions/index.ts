import { useCallback } from 'react'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { CONVERSATIONS_COPY } from '../../constants'
import {
  usePauseConversation,
  useResumeConversation,
  useSendConversationMessage
} from '../../services'

/** Everything the owner can do to the open conversation, with the feedback each one needs. */
export const useConversationActions = (conversationId: string | null) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const pauseMutation = usePauseConversation()
  const resumeMutation = useResumeConversation()
  const sendMutation = useSendConversationMessage()

  const pause = useCallback(async () => {
    if (!conversationId) return
    try {
      await pauseMutation.mutateAsync(conversationId)
      addSuccessNotification(CONVERSATIONS_COPY.paused)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }, [addErrorNotification, addSuccessNotification, conversationId, pauseMutation])

  const resume = useCallback(async () => {
    if (!conversationId) return
    try {
      await resumeMutation.mutateAsync(conversationId)
      addSuccessNotification(CONVERSATIONS_COPY.resumed)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }, [addErrorNotification, addSuccessNotification, conversationId, resumeMutation])

  /** Resolves true when the message went out, so the composer knows to clear itself. */
  const send = useCallback(
    async (text: string): Promise<boolean> => {
      if (!conversationId) return false
      try {
        await sendMutation.mutateAsync({ conversationId, text })
        addSuccessNotification(CONVERSATIONS_COPY.composer.sent)
        return true
      } catch (error) {
        addErrorNotification(getApiError(error).message)
        return false
      }
    },
    [addErrorNotification, addSuccessNotification, conversationId, sendMutation]
  )

  return {
    pause,
    resume,
    send,
    isPausing: pauseMutation.isPending,
    isResuming: resumeMutation.isPending,
    isSending: sendMutation.isPending
  }
}
