import { Card } from 'design-system-eduno'
import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

export interface IDetailPanelProps {
  title: string
  description?: string
  count?: number
  action?: ReactNode
  children: ReactNode
  className?: string
}

/**
 * One job of a ficha per card. The title is written as a sentence and weighs like one,
 * so each block says what it is for before its content is read.
 */
export const DetailPanel = ({
  title,
  description,
  count,
  action,
  children,
  className
}: IDetailPanelProps) => (
  <Card
    className={cn(
      'flex flex-col overflow-hidden rounded-xl border-0 shadow-surface',
      className
    )}
  >
    <header className="flex items-start justify-between gap-3 px-5 pb-3 pt-4">
      <div className="flex min-w-0 flex-col gap-0.5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          {title}
          {typeof count === 'number' && count > 0 ? (
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
              {count}
            </span>
          ) : null}
        </h2>
        {description ? (
          <p className="text-pretty text-xs text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </header>
    {children}
  </Card>
)
