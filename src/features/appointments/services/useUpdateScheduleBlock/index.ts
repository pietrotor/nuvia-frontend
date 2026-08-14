import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type {
  IScheduleBlockSummary,
  IUpdateScheduleBlockPayload
} from '../../types'

export const updateScheduleBlock = async ({
  id,
  ...body
}: IUpdateScheduleBlockPayload): Promise<IScheduleBlockSummary> => {
  const response = await apiClient.patch<IScheduleBlockSummary>(
    `/schedule-blocks/${id}`,
    body
  )
  return response.data
}

interface IUseUpdateScheduleBlockOptions {
  config?: MutationConfig<typeof updateScheduleBlock>
}

/**
 * Edits the reason of a block or lifts it. Lifting means `isActive: false`, never a delete:
 * the history has to keep saying the schedule was closed that afternoon.
 */
export const useUpdateScheduleBlock = ({
  config
}: IUseUpdateScheduleBlockOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: updateScheduleBlock,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    }
  })
}
