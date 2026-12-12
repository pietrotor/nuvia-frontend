import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'
import type { PaginatedResponse } from '@/types'

import type { IConversation } from '../../types'
import { replaceConversation } from '../../utils/replaceConversation'

export const resumeConversation = async (
  conversationId: string
): Promise<IConversation> => {
  const response = await apiClient.post<IConversation>(
    `/conversations/${conversationId}/resume`
  )
  return response.data
}

interface IUseResumeConversationOptions {
  config?: MutationConfig<typeof resumeConversation>
}

export const useResumeConversation = ({
  config
}: IUseResumeConversationOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: resumeConversation,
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
