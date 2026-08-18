import { Badge } from 'design-system-eduno'

import type { IOutcomeBadgeProps } from './types'

export const OutcomeBadge = ({ outcome, label }: IOutcomeBadgeProps) => {
  const variant =
    outcome.startsWith('handoff') ||
    outcome === 'failed' ||
    outcome === 'max_rounds'
      ? 'destructive'
      : outcome.startsWith('skipped')
        ? 'secondary'
        : 'success'

  return <Badge variant={variant}>{label}</Badge>
}
