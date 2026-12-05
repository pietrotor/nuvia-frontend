import { Card } from 'design-system-eduno'
import type { ComponentType, ReactNode } from 'react'

import { cn } from '@/utils/cn'

import { KEY_FACTS_COLUMNS } from './constants'

export type TKeyFactTone = 'neutral' | 'success' | 'primary' | 'alert'

export interface IKeyFact {
  id: string
  icon: ComponentType<{ className?: string }>
  label: string
  value: ReactNode
  detail?: ReactNode
  tone?: TKeyFactTone
  /** The value is a placeholder ("Nunca", "No atiende"), so it reads muted. */
  isEmpty?: boolean
  /** Flags the explaining line alone, when the figure itself is not the problem. */
  isDetailAlert?: boolean
}

interface IKeyFactsCardProps {
  facts: IKeyFact[]
}

const ICON_TONE: Record<TKeyFactTone, string> = {
  neutral: 'bg-muted text-muted-foreground',
  success: 'bg-success/15 text-success',
  primary: 'bg-primary/10 text-primary',
  alert: 'bg-destructive/10 text-destructive'
}

const KeyFact = ({
  icon: Icon,
  label,
  value,
  detail,
  tone = 'neutral',
  isEmpty = false,
  isDetailAlert = false
}: IKeyFact) => (
  <div className="flex min-w-0 items-start gap-3 px-3 py-3.5 sm:px-5 sm:py-4">
    <span
      aria-hidden
      className={cn(
        'hidden size-9 shrink-0 items-center justify-center rounded-lg sm:flex',
        ICON_TONE[tone]
      )}
    >
      <Icon className="size-4" />
    </span>
    <div className="flex min-w-0 flex-col">
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          'mt-0.5 font-semibold tabular-nums tracking-tight',
          typeof value === 'number'
            ? 'text-xl sm:text-2xl'
            : 'text-sm sm:text-lg',
          isEmpty && 'text-muted-foreground',
          !isEmpty && tone === 'alert' && 'text-destructive',
          !isEmpty && tone !== 'alert' && 'text-foreground'
        )}
      >
        {value}
      </dd>
      {detail ? (
        <dd
          className={cn(
            'mt-1 line-clamp-2 text-pretty text-xs',
            isDetailAlert
              ? 'font-medium text-destructive'
              : 'text-muted-foreground'
          )}
        >
          {detail}
        </dd>
      ) : null}
    </div>
  </div>
)

/**
 * The few figures a ficha is opened to check, side by side. Each one carries the line
 * that explains it; colour goes to the icon, and only an alert tints the figure itself.
 */
export const KeyFactsCard = ({ facts }: IKeyFactsCardProps) => (
  <Card className="overflow-hidden rounded-xl border-0 shadow-surface">
    <dl
      className={cn(
        'grid divide-x divide-border',
        KEY_FACTS_COLUMNS[facts.length] ?? 'grid-cols-3'
      )}
    >
      {facts.map(({ id, ...fact }) => (
        <KeyFact key={id} id={id} {...fact} />
      ))}
    </dl>
  </Card>
)
