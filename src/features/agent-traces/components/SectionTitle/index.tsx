import type { ISectionTitleProps } from './types'

export const SectionTitle = ({ children, hint }: ISectionTitleProps) => (
  <div className="flex items-baseline justify-between gap-2">
    <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
      {children}
    </h3>
    {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
  </div>
)
