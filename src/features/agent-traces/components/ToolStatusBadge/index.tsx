import { Badge } from 'design-system-eduno'

import { TOOL_STATUS_LABELS } from '../../constants'
import type { IToolStatusBadgeProps } from './types'

export const ToolStatusBadge = ({ status }: IToolStatusBadgeProps) => (
  <Badge
    variant={
      status === 'error'
        ? 'destructive'
        : status === 'warning'
          ? 'warning'
          : 'success'
    }
  >
    {TOOL_STATUS_LABELS[status]}
  </Badge>
)
