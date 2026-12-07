import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

interface ISendConversationMessageArgs {
  conversationId: string
  text: string
}

/** Sends as a person through the business number; the API pauses the agent for us. */
export const sendConversationMessage = async ({
  conversationId,
  text
}: ISendConversationMessageArgs): Promise<void> => {
  await apiClient.post(`/conversations/${conversationId}/messages`, { text })
}

interface IUseSendConversationMessageOptions {
  config?: MutationConfig<typeof sendConversationMessage>
}

export const useSendConversationMessage = ({
  config
}: IUseSendConversationMessageOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: sendConversationMessage,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({ queryKey: ['conversations'] })
      void queryClient.invalidateQueries({
        queryKey: ['conversation-messages', variables.conversationId]
      })
      config?.onSuccess?.(...args)
    }
  })
}
