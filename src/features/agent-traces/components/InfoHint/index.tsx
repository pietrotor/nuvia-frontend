import { Info } from 'design-system-eduno'

import type { IInfoHintProps } from './types'

export const InfoHint = ({ children }: IInfoHintProps) => (
  <p className="flex items-start gap-2 text-xs text-muted-foreground">
    <Info className="mt-0.5 size-3.5 shrink-0" />
    <span>{children}</span>
  </p>
)
