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
      className="app-page-loader__halo pointer-events-none absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[90px]"
    />

    <div className="relative flex flex-col items-center text-center">
      <div aria-hidden className="relative mb-5 h-12 w-14">
        <span className="app-page-loader__mark-dot absolute left-0 top-1 size-3.5 rounded-full bg-primary" />
        <span className="app-page-loader__mark-stroke absolute bottom-0 right-1 h-12 w-4 origin-center rotate-[32deg] rounded-full bg-primary" />
      </div>

      <span className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
        {SITE_NAME}
      </span>
      <span className="mt-1.5 text-sm text-muted-foreground">
        {LOADING_MESSAGE}
      </span>

      <div
        aria-hidden
        className="relative mt-7 h-[5.5rem] w-44 overflow-hidden rounded-lg bg-card p-3 shadow-surface"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="h-1.5 w-12 rounded-full bg-foreground/10" />
          <div className="flex gap-1">
            <span className="size-1.5 rounded-full bg-primary/25" />
            <span className="size-1.5 rounded-full bg-primary/50" />
            <span className="size-1.5 rounded-full bg-primary" />
          </div>
        </div>

        <div className="grid h-12 grid-cols-3 gap-2">
          <span className="app-page-loader__appointment app-page-loader__appointment--one mt-1 h-7 rounded-sm bg-primary/15" />
          <span className="app-page-loader__appointment app-page-loader__appointment--two mt-3 h-8 rounded-sm bg-primary/25" />
          <span className="app-page-loader__appointment app-page-loader__appointment--three h-6 rounded-sm bg-primary/15" />
        </div>

        <span className="app-page-loader__time-line absolute left-3 right-3 top-9 h-px bg-primary">
          <span className="absolute -left-0.5 -top-0.5 size-1 rounded-full bg-primary" />
        </span>
      </div>
    </div>
  </div>
)
