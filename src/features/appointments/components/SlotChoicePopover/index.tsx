import {
  Button,
  CalendarDays,
  Lock,
  Popover,
  PopoverContent,
  PopoverTrigger
} from 'design-system-eduno'
import { useMemo } from 'react'
import { createPortal } from 'react-dom'

import { AGENDA_COPY } from '../../constants'
import type { ISlotChoicePopoverProps } from './types'

const POPOVER_WIDTH_PX = 208
const POPOVER_HALF_HEIGHT_PX = 80
const VIEWPORT_PADDING_PX = 12

/**
 * Asks what a stretch of the grid is going to become, standing next to the stretch
 * instead of over it: the receptionist finds the gap first and decides after, and while she
 * decides she can still read the day behind. Clicking anywhere on the grid dismisses it and
 * picks a new stretch in the same gesture.
 *
 * On a stretch that is already taken only blocking is left, and the popover says why
 * rather than offering a booking the API is going to refuse.
 */
export const SlotChoicePopover = ({
  when,
  anchor,
  conflict = null,
  onChooseAppointment,
  onChooseBlock,
  onClose
}: ISlotChoicePopoverProps) => {
  const placement = useMemo<{
    side: 'left' | 'right'
    top: number
    left: number
  }>(() => {
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    const fallback = {
      side: 'right' as const,
      top: viewportHeight / 2,
      left: viewportWidth / 2
    }

    if (!anchor) return fallback

    const rightEdge = anchor.left + anchor.width
    const roomOnRight = viewportWidth - rightEdge
    const roomOnLeft = anchor.left
    const side = roomOnRight >= POPOVER_WIDTH_PX || roomOnRight >= roomOnLeft
      ? 'right'
      : 'left'

    return {
      side,
      left: side === 'right' ? rightEdge : anchor.left,
      // The content is centred on this point. Clamp the point instead of asking Radix to
      // flip above the selection, which is precisely what would cover the picked hours.
      top: Math.min(
        viewportHeight - POPOVER_HALF_HEIGHT_PX - VIEWPORT_PADDING_PX,
        Math.max(
          POPOVER_HALF_HEIGHT_PX + VIEWPORT_PADDING_PX,
          anchor.top + anchor.height / 2
        )
      )
    }
  }, [anchor])

  return (
    <Popover
      open
      onOpenChange={next => {
        if (!next) onClose()
      }}
    >
      {/* Stand-in for the stretch that was picked: invisible and untouchable, it only gives
          the popover a rectangle to sit beside without the grid losing a pixel to it. It
          hangs from the body because the coordinates are the viewport's, and a transform
          anywhere up the tree would make `fixed` mean something else. */}
      {createPortal(
        <PopoverTrigger
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none fixed"
          style={{ top: placement.top, left: placement.left }}
        />,
        document.body
      )}

      <PopoverContent
        side={placement.side}
        align="center"
        sideOffset={8}
        avoidCollisions={false}
        className="w-52 max-w-[calc(100vw-1.5rem)] p-3"
      >
        <p className="text-sm font-medium text-foreground">
          {AGENDA_COPY.slotChoice.title}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{when}</p>

        {/* Outranks the hour above it in weight and in fill, because it is what decides
            which of the two choices below is still there to take. */}
        {conflict && (
          <p className="mt-2 rounded-md bg-muted/40 px-2 py-1.5 text-xs text-foreground">
            {AGENDA_COPY.slotChoice.conflict[conflict]}
          </p>
        )}

        <div className="mt-3 flex flex-col gap-2">
          <Button
            size="sm"
            fullWidth
            disabled={Boolean(conflict)}
            onClick={onChooseAppointment}
          >
            <CalendarDays className="size-4" />
            {AGENDA_COPY.slotChoice.appointment}
          </Button>
          <Button
            size="sm"
            variant="outline"
            fullWidth
            onClick={onChooseBlock}
          >
            <Lock className="size-4" />
            {AGENDA_COPY.slotChoice.block}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
