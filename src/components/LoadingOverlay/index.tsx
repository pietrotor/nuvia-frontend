import { cn } from '@/utils/cn'

interface ILoadingOverlayProps {
  message: string
  className?: string
}

/**
 * Covers a surface that is filling for the first time. Where a list can be faked with
 * rows, a calendar cannot: a grid of grey blocks reads as appointments that are not
 * there. So the grid keeps its own shape underneath and the overlay says, in words, that
 * it is still loading.
 *
 * Needs a positioned ancestor.
 */
export const LoadingOverlay = ({ message, className }: ILoadingOverlayProps) => (
  <div
    role="status"
    aria-live="polite"
    className={cn(
      'absolute inset-0 z-30 flex items-center justify-center bg-card/70 backdrop-blur-[2px]',
      className
    )}
  >
    <span className="flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
      <span
        aria-hidden
        className="size-4 animate-spin rounded-full border-2 border-primary/25 border-t-primary"
      />
      <span className="text-sm text-muted-foreground">{message}</span>
    </span>
  </div>
)
