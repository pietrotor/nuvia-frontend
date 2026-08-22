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
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetGrabber,
  SheetHeader,
  SheetTitle,
  Tooltip,
  useDragToDismiss,
  X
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
  const { panelRef, handleProps } = useDragToDismiss<HTMLDivElement>({
    onDismiss: () => setOpen(false)
  })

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
      {/* The least used control of the bar — the order is set once, remembered, and the
        * columns can be dragged by their own heads anyway — so it is the one that lives
        * as a bare icon. The tooltip is what keeps it from having to be guessed. */}
      <Tooltip
        content={AGENDA_COPY.professionalOrder.title}
        delayDuration={TOOLTIP_DELAY_MS}
      >
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => setOpen(true)}
          className="size-11 shrink-0 sm:size-10"
          aria-label={AGENDA_COPY.professionalOrder.title}
        >
          <ArrowUpDown className="size-4" />
        </Button>
      </Tooltip>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          size="full"
          className="flex max-h-[85dvh] w-full flex-col gap-0 border-0 bg-transparent p-0 shadow-none sm:max-w-none [&>button]:hidden"
        >
          <div
            ref={panelRef}
            className="relative flex min-h-0 flex-col overflow-hidden rounded-t-2xl border-t border-border bg-background shadow-lg will-change-transform"
          >
            <SheetClose className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <X className="size-4" aria-hidden />
              <span className="sr-only">
                {AGENDA_COPY.professionalOrder.close}
              </span>
            </SheetClose>

            <div {...handleProps} className="flex-none touch-none select-none">
              <SheetGrabber />

              <SheetHeader className="space-y-1 border-b border-border px-6 pb-4 pr-14 pt-2 text-left">
                <SheetTitle className="text-lg font-semibold">
                  {AGENDA_COPY.professionalOrder.title}
                </SheetTitle>
                <SheetDescription>
                  {AGENDA_COPY.professionalOrder.description}
                </SheetDescription>
              </SheetHeader>
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={professionals.map(professional => professional.id)}
                strategy={verticalListSortingStrategy}
              >
                <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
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
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
