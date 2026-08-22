import { Tooltip } from 'design-system-eduno'

import { BranchIcon } from '@/components/BranchIcon'
import { cn } from '@/utils/cn'

import {
  BRANCH_SEPARATOR,
  BRANCH_TAG_COPY,
  BRANCH_TAG_VARIANT,
  DEFAULT_VISIBLE_BRANCHES,
  TOOLTIP_DELAY_MS
} from './constants'
import type { IBranchTagProps } from './types'

/**
 * Where someone works. Belonging is metadata, not status, so it never borrows the outlined
 * badge that means activo / inactivo: the icon carries the meaning and the names sit in one
 * quiet run instead of a row of chips competing with the name above them.
 */
export const BranchTag = ({
  names,
  variant = 'meta',
  maxVisible = DEFAULT_VISIBLE_BRANCHES,
  emptyLabel,
  className
}: IBranchTagProps) => {
  if (names.length === 0) {
    return emptyLabel ? (
      <span className={cn('text-xs text-muted-foreground/70', className)}>
        {emptyLabel}
      </span>
    ) : null
  }

  const visible = names.slice(0, maxVisible)
  const hidden = names.slice(maxVisible)

  return (
    <span
      className={cn(
        'inline-flex min-w-0 items-center gap-1.5',
        BRANCH_TAG_VARIANT[variant],
        className
      )}
    >
      {variant === 'meta' ? (
        <>
          <BranchIcon className="size-3.5 text-muted-foreground/70" />
          <span className="sr-only">
            {names.length > 1 ? BRANCH_TAG_COPY.many : BRANCH_TAG_COPY.one}
          </span>
        </>
      ) : null}

      <span className="truncate">{visible.join(BRANCH_SEPARATOR)}</span>

      {hidden.length > 0 ? (
        <>
          <Tooltip
            delayDuration={TOOLTIP_DELAY_MS}
            disableHoverableContent
            className="pointer-events-none"
            content={hidden.join(BRANCH_SEPARATOR)}
          >
            {/* Re-enables itself so the tag can be laid over a stretched link without
              * stealing the whole line from it. */}
            <span
              aria-hidden
              className="pointer-events-auto cursor-help text-xs font-medium tabular-nums text-muted-foreground/70"
            >
              +{hidden.length}
            </span>
          </Tooltip>
          <span className="sr-only">{hidden.join(BRANCH_SEPARATOR)}</span>
        </>
      ) : null}
    </span>
  )
}
