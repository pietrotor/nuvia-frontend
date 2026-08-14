import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IScheduleBlock, IScheduleBlocksParams } from '../../types'

export const getScheduleBlocks = async (
  params: IScheduleBlocksParams
): Promise<IScheduleBlock[]> => {
  const response = await apiClient.get<IScheduleBlock[]>('/schedule-blocks', {
    params
  })
  return response.data
}

interface IUseScheduleBlocksOptions {
  params: IScheduleBlocksParams
  config?: QueryConfig<typeof getScheduleBlocks>
}

export const useScheduleBlocks = ({
  params,
  config
}: IUseScheduleBlocksOptions) => {
  return useQuery({
    queryKey: ['schedule-blocks', params],
    queryFn: () => getScheduleBlocks(params),
    ...config
  })
}
