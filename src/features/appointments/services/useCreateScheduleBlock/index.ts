import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type {
  ICreateScheduleBlockPayload,
  IScheduleBlockSummary
} from '../../types'

export const createScheduleBlock = async (
  payload: ICreateScheduleBlockPayload
): Promise<IScheduleBlockSummary> => {
  const response = await apiClient.post<IScheduleBlockSummary>(
    '/schedule-blocks',
    payload
  )
  return response.data
}

interface IUseCreateScheduleBlockOptions {
  config?: MutationConfig<typeof createScheduleBlock>
}

/**
 * Closes a stretch of the schedule: a lunch break, a day off, a holiday. The blocked hours
 * stop being offered right away, both here and to the agent on WhatsApp, because both read
 * the same availability.
 */
export const useCreateScheduleBlock = ({
  config
}: IUseCreateScheduleBlockOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: createScheduleBlock,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    }
  })
}
