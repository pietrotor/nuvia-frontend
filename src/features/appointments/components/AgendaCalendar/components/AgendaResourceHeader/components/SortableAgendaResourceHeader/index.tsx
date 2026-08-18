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

  return (
    <div
      ref={setNodeRef}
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
          { ...attributes, ...listeners } as ComponentPropsWithoutRef<'button'>
        }
        onProfessionalSelect={onProfessionalSelect}
      />
    </div>
  )
}
