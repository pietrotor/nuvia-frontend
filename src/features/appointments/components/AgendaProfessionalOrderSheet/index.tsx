import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable'
import {
  ArrowUpDown,
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  Tooltip
} from 'design-system-eduno'
import { useState } from 'react'

import { AGENDA_COPY } from '../../constants'
import { TOOLTIP_DELAY_MS } from '../AgendaCalendar/constants'
import { SortableProfessionalRow } from './components/SortableProfessionalRow'
import type { IAgendaProfessionalOrderSheetProps } from './types'

/**
 * Bottom sheet to reorder agenda columns on touch (and as a desktop shortcut).
 * Saves through the same localStorage order the day-view headers use.
 */
export const AgendaProfessionalOrderSheet = ({
  professionals,
  onReorder
}: IAgendaProfessionalOrderSheetProps) => {
  const [open, setOpen] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    onReorder(String(active.id), String(over.id))
  }

  if (professionals.length < 2) return null

  return (
    <>
      {/* The least used control of the bar — the order is set once and remembered — so it
        * gives up its label first when the row runs out of room. The tooltip is what keeps
        * the icon from having to be guessed. */}
      <Tooltip
        content={AGENDA_COPY.professionalOrder.title}
        delayDuration={TOOLTIP_DELAY_MS}
      >
        <Button
          type="button"
          variant="outline"
          onClick={() => setOpen(true)}
          className="h-11 shrink-0 sm:h-10"
          aria-label={AGENDA_COPY.professionalOrder.title}
        >
          <ArrowUpDown className="size-4" />
          <span className="hidden lg:inline">
            {AGENDA_COPY.professionalOrder.trigger}
          </span>
        </Button>
      </Tooltip>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          size="full"
          className="flex max-h-[85vh] w-full flex-col gap-0 overflow-hidden rounded-t-2xl p-0 sm:max-w-none"
        >
          <SheetHeader className="flex-none space-y-1 border-b border-border px-6 py-5 pr-14 text-left">
            <SheetTitle className="text-lg font-semibold">
              {AGENDA_COPY.professionalOrder.title}
            </SheetTitle>
            <SheetDescription>
              {AGENDA_COPY.professionalOrder.description}
            </SheetDescription>
          </SheetHeader>

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={professionals.map(professional => professional.id)}
              strategy={verticalListSortingStrategy}
            >
              <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4 py-4 sm:px-6">
                {professionals.map(professional => (
                  <SortableProfessionalRow
                    key={professional.id}
                    id={professional.id}
                    name={professional.name}
                    avatarUrl={professional.avatarUrl}
                  />
                ))}
              </ul>
            </SortableContext>
          </DndContext>
        </SheetContent>
      </Sheet>
    </>
  )
}
