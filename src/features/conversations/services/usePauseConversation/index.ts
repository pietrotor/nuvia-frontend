import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'
import type { PaginatedResponse } from '@/types'

import type { IConversation } from '../../types'
import { replaceConversation } from '../../utils/replaceConversation'

export const pauseConversation = async (
  conversationId: string
): Promise<IConversation> => {
  const response = await apiClient.post<IConversation>(
    `/conversations/${conversationId}/pause`
  )
  return response.data
}

interface IUsePauseConversationOptions {
  config?: MutationConfig<typeof pauseConversation>
}

export const usePauseConversation = ({
  config
}: IUsePauseConversationOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: pauseConversation,
    ...config,
    onSuccess: (...args) => {
      const [updated] = args
      queryClient.setQueriesData<PaginatedResponse<IConversation>>(
        { queryKey: ['conversations'] },
        page => (page ? replaceConversation(page, updated) : page)
      )
      void queryClient.invalidateQueries({ queryKey: ['conversations'] })
      config?.onSuccess?.(...args)
    }
  })
}
