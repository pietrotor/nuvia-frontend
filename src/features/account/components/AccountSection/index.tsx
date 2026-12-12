import type { IAccountSectionProps } from './types'

/**
 * A group of the account page, laid straight on the page: what it is on the left, its
 * controls across the rest of the width. Nothing draws a box — the title column is what
 * holds the group together.
 */
export const AccountSection = ({
  title,
  description,
  children
}: IAccountSectionProps) => (
  <section className="grid gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
    <div className="flex flex-col gap-1">
      <h2 className="text-balance text-base font-semibold text-foreground">
        {title}
      </h2>
      <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>

    <div className="min-w-0">{children}</div>
  </section>
)
