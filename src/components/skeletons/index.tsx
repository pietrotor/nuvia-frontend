import { Skeleton } from 'design-system-eduno'

import { cn } from '@/utils/cn'

interface ISkeletonLineProps {
  className?: string
  /** Milliseconds of offset so a list of rows does not pulse in unison. */
  delayMs?: number
}

/**
 * A line of text while it loads. The `rounded-md` of the design system reads as a pill
 * once the bar is only twelve pixels tall, so text-sized placeholders take the tighter
 * corner and the height of the line they stand in for.
 */
export const SkeletonLine = ({ className, delayMs }: ISkeletonLineProps) => (
  <Skeleton
    className={cn('h-3 rounded-sm', className)}
    style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
  />
)

interface ISkeletonTextProps {
  lines?: number
  className?: string
  lineClassName?: string
  delayMs?: number
}

/**
 * A paragraph. The last line is short because that is what a paragraph looks like, and a
 * stack of equal bars is exactly what makes a skeleton read as a grey box.
 */
export const SkeletonText = ({
  lines = 2,
  className,
  lineClassName,
  delayMs
}: ISkeletonTextProps) => (
  <div className={cn('flex flex-col gap-1.5', className)}>
    {Array.from({ length: lines }).map((_, index) => (
      <SkeletonLine
        key={index}
        delayMs={delayMs}
        className={cn(
          'w-full',
          index === lines - 1 && lines > 1 && 'w-3/5',
          lineClassName
        )}
      />
    ))}
  </div>
)

interface ISkeletonTabsListProps {
  /** One width per tab, so the bar is as wide as the labels it stands in for. */
  widths: string[]
  className?: string
}

/**
 * The tab bar of a ficha while it loads. It reproduces the tray of `TabsList` — same
 * height, same radius, same tonal background — so the page does not grow a new row when
 * the real tabs mount.
 */
export const SkeletonTabsList = ({
  widths,
  className
}: ISkeletonTabsListProps) => (
  <div
    aria-hidden
    className={cn(
      'inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-muted p-1',
      className
    )}
  >
    {widths.map((width, index) => (
      <SkeletonLine
        key={index}
        delayMs={index * 60}
        className={cn('h-5 rounded-md bg-foreground/10', width)}
      />
    ))}
  </div>
)

interface ISkeletonFieldProps {
  className?: string
  delayMs?: number
}

/**
 * A labelled control in a form that has not arrived yet: the label above, the box of the
 * input below at the height the design system gives it.
 */
export const SkeletonField = ({ className, delayMs }: ISkeletonFieldProps) => (
  <div className={cn('flex flex-col gap-2', className)}>
    <SkeletonLine className="w-24" delayMs={delayMs} />
    <Skeleton
      className="h-10 w-full rounded-md"
      style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
    />
  </div>
)
