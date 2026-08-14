import {
  AlertTriangle,
  Button,
  Card,
  CardContent,
  EmptyState,
  Plus,
  RefreshCw,
  ShieldCheck
} from 'design-system-eduno'
import type { ReactNode } from 'react'

import { PageHeader } from '@/components/PageHeader'
import { cn } from '@/utils/cn'

import { FailedListPreview } from './components/FailedListPreview'
import { RESOURCE_LIST_ERROR_COPY } from './constants'

export interface IResourceListEmpty {
  title: string
  description: string
  actionLabel: string
}

export interface IResourceListShellProps {
  title: string
  description: string
  addLabel: string
  onAdd: () => void
  addDisabled?: boolean
  /** When true, the catalogue has no rows yet (ignore search). */
  isCatalogueEmpty: boolean
  empty: IResourceListEmpty
  loadError?: string | null
  retryLabel: string
  onRetry: () => void
  isLoading?: boolean
  isRetrying?: boolean
  /** Extra alerts above the content (e.g. no active branch). */
  banner?: ReactNode
  /** Search or filters, between the banner and the content. */
  toolbar?: ReactNode
  /** The list itself: a table, a grid of cards, whatever the catalogue reads best as. */
  content: ReactNode
  /**
   * When false, skip both the empty state and the content — used when a prerequisite is
   * missing (no active branch) and the banner already explains why.
   */
  showContent?: boolean
  /** Overlays that live outside the flow: drawers, confirmations. */
  children?: ReactNode
  className?: string
}

/**
 * Shared chrome for every catalogue: one Add in the header, a real empty state when the
 * catalogue is still empty, one place to report a load failure. What the rows look like is
 * the only thing a feature decides — the page around them is the same in the six screens.
 */
export const ResourceListShell = ({
  title,
  description,
  addLabel,
  onAdd,
  addDisabled = false,
  isCatalogueEmpty,
  empty,
  loadError,
  retryLabel,
  onRetry,
  isLoading = false,
  isRetrying = false,
  banner,
  toolbar,
  content,
  showContent = true,
  children,
  className
}: IResourceListShellProps) => {
  const showEmpty = showContent && !loadError && !isLoading && isCatalogueEmpty

  return (
    <div className={cn('flex flex-col gap-4 p-4 md:p-0', className)}>
      <PageHeader
        title={title}
        description={description}
        action={
          <Button onClick={onAdd} disabled={addDisabled}>
            <Plus className="size-4" />
            {addLabel}
          </Button>
        }
      />

      {banner}

      {loadError ? (
        <Card role="alert" className="overflow-hidden shadow-none">
          <CardContent className="grid p-0 pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,34%)]">
            <div className="flex min-h-[19rem] items-center px-6 py-10 sm:px-10">
              <div className="flex max-w-xl flex-col gap-6">
                <div className="flex items-start gap-4">
                  <AlertTriangle
                    className="mt-1 size-6 shrink-0 text-destructive"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-2">
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      {loadError}
                    </h2>
                    <p className="max-w-prose text-sm leading-6 text-muted-foreground">
                      {RESOURCE_LIST_ERROR_COPY.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 size-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-foreground">
                      {RESOURCE_LIST_ERROR_COPY.dataSafe}
                    </p>
                    <p className="text-xs leading-5 text-muted-foreground">
                      {RESOURCE_LIST_ERROR_COPY.guidance}
                    </p>
                  </div>
                </div>

                <Button
                  className="group w-full sm:w-fit"
                  onClick={onRetry}
                  isLoading={isRetrying}
                  disabled={isRetrying}
                >
                  {!isRetrying ? (
                    <RefreshCw
                      className="size-4 transition-transform duration-200 group-hover:rotate-90"
                      aria-hidden="true"
                    />
                  ) : null}
                  {isRetrying ? RESOURCE_LIST_ERROR_COPY.retrying : retryLabel}
                </Button>
              </div>
            </div>

            <FailedListPreview />
          </CardContent>
        </Card>
      ) : showEmpty ? (
        <div className="flex min-h-[16rem] items-center justify-center px-4 py-10">
          <EmptyState
            title={empty.title}
            description={empty.description}
            action={
              <Button onClick={onAdd} disabled={addDisabled}>
                <Plus className="size-4" />
                {empty.actionLabel}
              </Button>
            }
          />
        </div>
      ) : showContent ? (
        <>
          {toolbar}
          {content}
        </>
      ) : null}

      {children}
    </div>
  )
}
