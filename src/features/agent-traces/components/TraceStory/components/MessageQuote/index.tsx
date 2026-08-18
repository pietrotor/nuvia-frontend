import { cn } from '@/utils/cn'

import type { IMessageQuoteProps } from './types'

export const MessageQuote = ({ text, inbound }: IMessageQuoteProps) => (
  <p
    className={cn(
      'rounded-md px-3 py-2 text-sm whitespace-pre-wrap',
      inbound ? 'bg-muted' : 'bg-primary/10'
    )}
  >
    {text}
  </p>
)
