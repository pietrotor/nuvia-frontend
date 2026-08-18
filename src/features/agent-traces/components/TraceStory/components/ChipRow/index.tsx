import { Badge } from 'design-system-eduno'

import type { IChipRowProps } from './types'

export const ChipRow = ({ title, hint, items, variant }: IChipRowProps) => (
  <div className="space-y-1">
    <p className="text-xs text-muted-foreground">
      {title}
      {hint ? ` — ${hint}` : ''}
    </p>
    <div className="flex flex-wrap gap-1">
      {items.map(item => (
        <Badge key={item} variant={variant}>
          {item}
        </Badge>
      ))}
    </div>
  </div>
)
