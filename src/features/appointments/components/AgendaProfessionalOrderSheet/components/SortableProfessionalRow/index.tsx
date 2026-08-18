import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

import { ProfessionalAvatar } from '@/features/professionals/components/ProfessionalAvatar'
import { cn } from '@/utils/cn'

import { AGENDA_COPY } from '../../../../constants'
import { DragHandleIcon } from '../../../DragHandleIcon'
import type { ISortableProfessionalRowProps } from './types'

export const SortableProfessionalRow = ({
  id,
  name,
  avatarUrl
}: ISortableProfessionalRowProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id })

  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition
      }}
      className={cn(
        'flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5',
        isDragging && 'z-10 shadow-md ring-1 ring-primary/30'
      )}
    >
      <button
        type="button"
        className="flex size-9 shrink-0 touch-none items-center justify-center rounded-md text-muted-foreground hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label={AGENDA_COPY.professionalOrder.dragHandleAriaLabel(name)}
        {...attributes}
        {...listeners}
      >
        <DragHandleIcon className="size-4" />
      </button>
      <ProfessionalAvatar
        name={name}
        avatarUrl={avatarUrl}
        className="size-9 shrink-0"
      />
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
        {name}
      </span>
    </li>
  )
}
