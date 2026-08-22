import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { ComponentPropsWithoutRef } from 'react'

import { AgendaResourceHeaderView } from '../AgendaResourceHeaderView'
import type { ISortableAgendaResourceHeaderProps } from './types'

export const SortableAgendaResourceHeader = ({
  resource,
  isDense,
  onProfessionalSelect
}: ISortableAgendaResourceHeaderProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: resource.id })

  /* The grip is something a pointer aims at and the keyboard tabs to. A finger has nothing
   * to aim at — it is hidden on a phone — so there the whole header is the handle, held
   * down rather than grabbed. Splitting the listeners is what keeps one gesture from
   * starting two drags on a device that has both. */
  const { onTouchStart, ...pointerListeners } = listeners ?? {}

  return (
    <div
      ref={setNodeRef}
      onTouchStart={onTouchStart as ComponentPropsWithoutRef<'div'>['onTouchStart']}
      style={{
        transform: CSS.Transform.toString(transform),
        transition
      }}
      className={isDragging ? 'z-20' : undefined}
    >
      <AgendaResourceHeaderView
        resource={resource}
        isDense={isDense}
        isDragging={isDragging}
        dragHandleProps={
          {
            ...attributes,
            ...pointerListeners
          } as ComponentPropsWithoutRef<'button'>
        }
        onProfessionalSelect={onProfessionalSelect}
      />
    </div>
  )
}
