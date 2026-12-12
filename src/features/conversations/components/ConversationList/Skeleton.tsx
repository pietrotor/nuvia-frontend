import { Skeleton } from 'design-system-eduno'

const ROWS = 6

export const ConversationListSkeleton = () => (
  <ul className="divide-y divide-border/70" aria-hidden="true">
    {Array.from({ length: ROWS }, (_, index) => (
      <li key={index} className="flex flex-col gap-2 px-4 py-3">
        <div className="flex items-center justify-between gap-6">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-8" />
        </div>
        <Skeleton className="h-3 w-24" />
      </li>
    ))}
  </ul>
)
