import type { IScheduleBlock } from '../../../types'

export interface IScheduleBlockDetailDrawerProps {
  block: IScheduleBlock
  timeZone: string
  onClose: () => void
}
