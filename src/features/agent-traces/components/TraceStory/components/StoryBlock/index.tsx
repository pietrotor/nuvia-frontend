import type { IStoryBlockProps } from './types'

export const StoryBlock = ({ title, hint, children }: IStoryBlockProps) => (
  <li className="space-y-2">
    <div className="flex items-baseline justify-between gap-2">
      <h4 className="text-sm font-semibold">{title}</h4>
      {hint ? (
        <span className="text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </div>
    <div className="space-y-2 border-l-2 border-border pl-3">{children}</div>
  </li>
)
