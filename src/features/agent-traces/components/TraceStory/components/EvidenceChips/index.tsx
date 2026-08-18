import { Badge } from 'design-system-eduno'

import type { IEvidenceChipsProps } from './types'

/** Datos duros enfrentados: lo que las tools habilitaron vs. lo que el bot terminó diciendo. */
export const EvidenceChips = ({
  title,
  hint,
  items,
  variant
}: IEvidenceChipsProps) => (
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
