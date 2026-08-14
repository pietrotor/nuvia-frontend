import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

interface IDetailSectionProps {
  title: string
  /** Rendered next to the title so a list says how long it is before being read. */
  count?: number
  action?: ReactNode
  children: ReactNode
  className?: string
}

/**
 * The grouping unit of a ficha, and of the forms that fill one. The heading is metadata,
 * not content: it stays small and muted so the eye lands on the data first, and it sits a
 * level above the label of a field, which is what gives a stack of controls a shape. The
 * sections separate by air, or by one hairline, instead of by another bordered box.
 */
export const DetailSection = ({
  title,
  count,
  action,
  children,
  className
}: IDetailSectionProps) => (
  <section className={cn('flex flex-col gap-3', className)}>
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {title}
        {typeof count === 'number' ? (
          <span className="ml-1.5 tabular-nums text-muted-foreground/60">
            {count}
          </span>
        ) : null}
      </h2>
      {action}
    </div>
    {children}
  </section>
)
