import { SkeletonLine } from '@/components/skeletons'

interface IConversationListSkeletonProps {
  rows?: number
}

/**
 * The sidebar of conversations before it answers. Same two-line row as the real button,
 * divided by the same hairline, so the list does not reflow when the names land.
 */
export const ConversationListSkeleton = ({
  rows = 5
}: IConversationListSkeletonProps) => (
  <ul aria-hidden>
    {Array.from({ length: rows }).map((_, index) => {
      const delayMs = index * 90

      return (
        <li
          key={index}
          className="flex flex-col gap-2 border-b border-border px-3 py-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <SkeletonLine className="h-3.5 w-32" delayMs={delayMs} />
          </div>
          <div className="flex items-center justify-between gap-2">
            <SkeletonLine className="w-24" delayMs={delayMs} />
            <SkeletonLine className="w-16" delayMs={delayMs} />
          </div>
        </li>
      )
    })}
  </ul>
)
