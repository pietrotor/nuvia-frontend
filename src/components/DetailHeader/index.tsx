import { ChevronLeft } from 'design-system-eduno'
import type { ReactNode } from 'react'

interface IDetailHeaderProps {
  backLabel: string
  onBack: () => void
  title: string
  /** One line of real data about the entity — never a description of the page. */
  meta?: ReactNode
  avatar?: ReactNode
  badges?: ReactNode
  actions?: ReactNode
}

/**
 * Header of a ficha. Unlike `PageHeader`, which announces a section of the panel, this one
 * carries an identity: the name is the focal point and everything else is deliberately
 * demoted, so the name is never repeated further down the page.
 */
export const DetailHeader = ({
  backLabel,
  onBack,
  title,
  meta,
  avatar,
  badges,
  actions
}: IDetailHeaderProps) => (
  <header className="flex flex-col gap-3">
    <button
      type="button"
      onClick={onBack}
      className="group -ml-1 inline-flex w-fit items-center gap-1 rounded-md px-1 py-0.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
      {backLabel}
    </button>

    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        {avatar}
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
            <h1 className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {title}
            </h1>
            {badges}
          </div>
          {meta ? (
            <div className="text-sm text-muted-foreground">{meta}</div>
          ) : null}
        </div>
      </div>

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      ) : null}
    </div>
  </header>
)
