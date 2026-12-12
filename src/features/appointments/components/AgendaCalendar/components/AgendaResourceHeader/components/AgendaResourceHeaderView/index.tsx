import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from 'design-system-eduno'
import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react'

import { ProfessionalAvatar } from '@/features/professionals/components/ProfessionalAvatar'
import { cn } from '@/utils/cn'

import { AGENDA_COPY } from '../../../../../../constants'
import {
  PROFESSIONAL_PREVIEW_CLOSE_DELAY_MS,
  PROFESSIONAL_PREVIEW_COPY,
  PROFESSIONAL_PREVIEW_OPEN_DELAY_MS
} from '../../../../constants'
import { ProfessionalDutyStatusEnum } from '../../../../utils'
import { DragHandleIcon } from '../../../../../DragHandleIcon'
import { ProfessionalPreviewCard } from '../../ProfessionalPreviewCard'
import type { IAgendaResourceHeaderViewProps } from './types'

/**
 * Presentational day-view column header. Sortable chrome is layered by the parent.
 */
export const AgendaResourceHeaderView = ({
  resource,
  isDense = false,
  isDragging = false,
  dragHandleProps,
  onProfessionalSelect
}: IAgendaResourceHeaderViewProps) => {
  const { preview } = resource
  const [open, setOpen] = useState(false)
  const openTimerRef = useRef<number | null>(null)
  const closeTimerRef = useRef<number | null>(null)
  /* Closing returns focus to the trigger, and a focus that opens the card would reopen
   * what the person just dismissed. Stays on until the pointer or the focus leaves. */
  const suppressReopenRef = useRef(false)

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  useEffect(() => () => clearTimers(), [clearTimers])

  const scheduleOpen = useCallback(() => {
    if (isDragging) return
    clearTimers()
    openTimerRef.current = window.setTimeout(() => {
      setOpen(true)
      openTimerRef.current = null
    }, PROFESSIONAL_PREVIEW_OPEN_DELAY_MS)
  }, [clearTimers, isDragging])

  const scheduleClose = useCallback(() => {
    clearTimers()
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false)
      closeTimerRef.current = null
    }, PROFESSIONAL_PREVIEW_CLOSE_DELAY_MS)
  }, [clearTimers])

  const keepOpen = useCallback(() => {
    clearTimers()
    setOpen(true)
  }, [clearTimers])

  const handleOpenChange = useCallback(
    (next: boolean) => {
      clearTimers()
      suppressReopenRef.current = !next
      setOpen(next)
    },
    [clearTimers]
  )

  const handleMouseEnter = useCallback(() => {
    suppressReopenRef.current = false
    scheduleOpen()
  }, [scheduleOpen])

  // Only the keyboard opens on focus: a click already toggles through the trigger.
  const handleFocus = useCallback(
    (event: FocusEvent<HTMLButtonElement>) => {
      if (suppressReopenRef.current) return
      if (!event.currentTarget.matches(':focus-visible')) return

      keepOpen()
    },
    [keepOpen]
  )

  const handleBlur = useCallback(() => {
    suppressReopenRef.current = false
  }, [])

  const handleFilter = () => {
    handleOpenChange(false)
    onProfessionalSelect?.(resource.id)
  }

  /* Nobody works every day, and with a whole team on screen half the columns can be shut.
   * Dimming the name is what tells apart a column with nothing booked from one that is
   * closed, without adding a word to a header that has no room for one. */
  const isOffDuty = preview.dutyStatus === ProfessionalDutyStatusEnum.OFF

  return (
    <div
      className={cn(
        'group flex items-center justify-center gap-0.5 py-1 transition-opacity',
        isDragging && 'opacity-90',
        // The column below is hatched; the name fades with it so both read as one answer.
        resource.isBlocked && 'opacity-45'
      )}
    >
      {/* Kept in the layout and out of the flow of attention: reordering columns is a
        * once-in-a-while thing, and five grips over five names read as clutter every other
        * day. The space stays reserved, so nothing shifts when it appears. */}
      {dragHandleProps ? (
        <button
          type="button"
          className={cn(
            'hidden shrink-0 touch-none items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity hover:bg-muted/70 hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary group-hover:opacity-100 md:flex',
            isDragging && 'opacity-100',
            isDense ? 'size-7' : 'size-8'
          )}
          aria-label={AGENDA_COPY.professionalOrder.columnDragHandleAriaLabel(
            resource.name
          )}
          {...dragHandleProps}
        >
          <DragHandleIcon className={isDense ? 'size-3.5' : 'size-4'} />
        </button>
      ) : null}

      <Popover
        modal={false}
        open={open && !isDragging}
        onOpenChange={handleOpenChange}
      >
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label={PROFESSIONAL_PREVIEW_COPY.triggerAriaLabel(
              resource.name,
              preview.appointmentCount
            )}
            className={cn(
              'flex max-w-full items-center rounded-md text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
              isDense
                ? 'min-h-9 gap-1.5 px-1 py-1'
                : 'min-h-11 gap-2 px-2 py-1.5'
            )}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={scheduleClose}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            <span className="relative shrink-0">
              <ProfessionalAvatar
                name={resource.name}
                avatarUrl={resource.avatarUrl}
                className={cn(
                  isDense ? 'size-6' : 'size-7',
                  isOffDuty && 'opacity-60'
                )}
              />
              {/* The whole day, past hours included: the grid rarely fits it on one
                * screen, and this is what says there is more above or below. */}
              {preview.appointmentCount > 0 && (
                <span
                  aria-hidden
                  className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold leading-none tabular-nums text-primary-foreground ring-2 ring-card"
                >
                  {preview.appointmentCount}
                </span>
              )}
            </span>
            {/* The whole name is one hover away, in the preview, and in the label the
              * screen reader announces. */}
            <span
              className={cn(
                'truncate font-medium',
                isDense ? 'text-xs' : 'text-sm',
                isOffDuty ? 'text-muted-foreground' : 'text-foreground'
              )}
            >
              {resource.columnLabel}
            </span>
          </button>
        </PopoverTrigger>

        <PopoverContent
          align="center"
          side="bottom"
          sideOffset={8}
          className="w-72 p-4"
          onMouseEnter={keepOpen}
          onMouseLeave={scheduleClose}
          onOpenAutoFocus={event => event.preventDefault()}
        >
          <ProfessionalPreviewCard
            preview={preview}
            onFilter={handleFilter}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
