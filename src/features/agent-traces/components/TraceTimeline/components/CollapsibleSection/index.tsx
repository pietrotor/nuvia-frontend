import { ChevronDown } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import type { ICollapsibleSectionProps } from './types'

export const CollapsibleSection = ({
  title,
  hint,
  open,
  onToggle,
  children
}: ICollapsibleSectionProps) => (
  <section className="space-y-3">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full items-center justify-between gap-2 border-t border-border pt-3 text-left"
    >
      <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
      </span>
      <span className="flex items-center gap-2 text-xs text-muted-foreground">
        {hint ? <span className="truncate">{hint}</span> : null}
        <ChevronDown
          className={cn('size-4 transition-transform', open && 'rotate-180')}
        />
      </span>
    </button>
    {open ? children : null}
  </section>
)
