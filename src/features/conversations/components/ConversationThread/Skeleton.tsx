import { Skeleton } from 'design-system-eduno'

const BUBBLES = [
  { side: 'justify-start', width: 'w-56' },
  { side: 'justify-end', width: 'w-64' },
  { side: 'justify-start', width: 'w-40' },
  { side: 'justify-end', width: 'w-52' }
]

export const ConversationThreadSkeleton = () => (
  <div className="flex flex-col gap-4 p-4" aria-hidden="true">
    {BUBBLES.map((bubble, index) => (
      <div key={index} className={`flex ${bubble.side}`}>
        <Skeleton className={`h-12 rounded-2xl ${bubble.width}`} />
      </div>
    ))}
  </div>
)
