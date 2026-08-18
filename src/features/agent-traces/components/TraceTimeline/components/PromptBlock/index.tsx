import type { IPromptBlockProps } from './types'

export const PromptBlock = ({ title, content }: IPromptBlockProps) => {
  if (!content) return null

  return (
    <details className="rounded-md border border-border/60 bg-muted/30">
      <summary className="cursor-pointer px-3 py-2 text-sm font-medium">
        {title}
      </summary>
      <pre className="max-h-72 overflow-auto border-t border-border/60 p-3 text-xs whitespace-pre-wrap">
        {content}
      </pre>
    </details>
  )
}
