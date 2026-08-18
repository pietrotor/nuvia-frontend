import { AlertTriangle, Check, CircleX } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import type { IToneIconProps } from './types'

export const ToneIcon = ({ tone, className }: IToneIconProps) => {
  if (tone === 'error')
    return <CircleX className={cn('size-5 text-destructive', className)} />
  if (tone === 'warning')
    return <AlertTriangle className={cn('size-5 text-amber-600', className)} />
  return <Check className={cn('size-5 text-emerald-600', className)} />
}
