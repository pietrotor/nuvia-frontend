import { SITE_NAME } from '@/config'

const LOADING_MESSAGE = 'Preparando tu espacio…'

/**
 * Branded fallback shown while the first lazy route is loading.
 *
 * It stays intentionally light: this state should make a reload feel deliberate without
 * delaying the route or competing with the screen that follows it.
 */
export const AppPageLoader = () => (
  <div
    role="status"
    aria-live="polite"
    className="fixed inset-0 z-50 flex min-h-dvh items-center justify-center overflow-hidden bg-background px-6"
  >
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.08] blur-[80px]"
    />

    <div className="relative flex flex-col items-center gap-5 text-center">
      <span className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
        {SITE_NAME}
      </span>

      <div aria-hidden className="flex items-center gap-1.5">
        <span className="size-1.5 animate-pulse rounded-full bg-primary [animation-delay:-300ms]" />
        <span className="size-1.5 animate-pulse rounded-full bg-primary [animation-delay:-150ms]" />
        <span className="size-1.5 animate-pulse rounded-full bg-primary" />
      </div>

      <span className="text-sm text-muted-foreground">{LOADING_MESSAGE}</span>
    </div>
  </div>
)
