import { SkeletonLine } from '@/components/skeletons'
import { cn } from '@/utils/cn'

/**
 * A conversation is bubbles alternating sides, and that alternation is the whole shape of
 * the screen. Left-aligned blocks of equal width read as a form, not as a chat, so the
 * placeholder keeps the sides, the radius and the tone of the real bubbles.
 */
const BUBBLES = [
  { isInbound: true, lines: 2, width: 'w-3/5' },
  { isInbound: false, lines: 3, width: 'w-4/5' },
  { isInbound: true, lines: 1, width: 'w-2/5' },
  { isInbound: false, lines: 2, width: 'w-3/5' }
]

export const ConversationThreadSkeleton = () => (
  <div
    className="flex h-full flex-col overflow-hidden border-r border-border p-4"
    aria-hidden
  >
    <ol className="space-y-4">
      {BUBBLES.map((bubble, index) => {
        const delayMs = index * 90

        return (
          <li
            key={index}
            className={cn(
              'flex flex-col gap-1',
              bubble.isInbound ? 'items-start' : 'items-end'
            )}
          >
            <div
              className={cn(
                'flex max-w-[85%] flex-col gap-1.5 rounded-2xl px-3 py-2.5',
                bubble.width,
                bubble.isInbound ? 'bg-muted' : 'bg-primary/15'
              )}
            >
              <SkeletonLine className="h-2 w-12 bg-foreground/10" />
              {Array.from({ length: bubble.lines }).map((_, line) => (
                <SkeletonLine
                  key={line}
                  delayMs={delayMs}
                  className={cn(
                    'bg-foreground/10',
                    line === bubble.lines - 1 && bubble.lines > 1
                      ? 'w-2/3'
                      : 'w-full'
                  )}
                />
              ))}
            </div>
          </li>
        )
      })}
    </ol>
  </div>
)
