import type { ReactNode } from 'react'
import { Typography } from 'design-system-eduno'

interface IPageHeaderProps {
  title: string
  description?: string
  action?: ReactNode
}

/**
 * Shared header for every list and settings page: title, optional description, and the
 * primary action on the right. Keeps the six CRUD screens looking like one product.
 */
export const PageHeader = ({ title, description, action }: IPageHeaderProps) => {
  return (
    <div className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 flex-col gap-1">
        <Typography variant="h3" className="text-xl font-semibold sm:text-2xl">
          {title}
        </Typography>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
