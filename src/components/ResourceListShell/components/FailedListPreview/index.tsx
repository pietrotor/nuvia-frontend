import { CircleX } from 'design-system-eduno'

const PREVIEW_ROWS = [
  ['w-20', 'w-28', 'w-12'],
  ['w-24', 'w-20', 'w-16'],
  ['w-16', 'w-32', 'w-10'],
  ['w-28', 'w-24', 'w-14']
] as const

/**
 * A static trace of the list that failed to arrive. It preserves the user's spatial
 * context without pretending the data is loading or inventing catalogue content.
 */
export const FailedListPreview = () => (
  <div
    aria-hidden="true"
    className="relative hidden min-h-[19rem] overflow-hidden border-l border-border bg-muted/20 lg:block"
  >
    <div className="grid h-11 grid-cols-[1fr_1.25fr_0.65fr] items-center gap-4 border-b border-border bg-muted/30 px-5">
      <span className="h-1.5 w-12 rounded-full bg-muted-foreground/20" />
      <span className="h-1.5 w-16 rounded-full bg-muted-foreground/20" />
      <span className="h-1.5 w-10 rounded-full bg-muted-foreground/20" />
    </div>

    <div className="divide-y divide-border/70 px-5">
      {PREVIEW_ROWS.map((row, index) => (
        <div
          key={index}
          className="grid h-12 grid-cols-[1fr_1.25fr_0.65fr] items-center gap-4"
        >
          {row.map(width => (
            <span
              key={width}
              className={`h-2 max-w-full rounded-full bg-muted-foreground/10 ${width}`}
            />
          ))}
        </div>
      ))}
    </div>

    <div className="absolute inset-x-5 bottom-7 flex items-center gap-3">
      <span className="h-px flex-1 bg-border" />
      <CircleX className="size-5 text-destructive/70" />
      <span className="h-px flex-1 bg-border" />
    </div>
  </div>
)
