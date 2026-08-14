import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from 'design-system-eduno'
import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react'

import { ProfessionalAvatar } from '@/features/professionals/components/ProfessionalAvatar'
import { cn } from '@/utils/cn'

import {
  PROFESSIONAL_PREVIEW_CLOSE_DELAY_MS,
  PROFESSIONAL_PREVIEW_COPY,
  PROFESSIONAL_PREVIEW_OPEN_DELAY_MS
} from '../../constants'
import { ProfessionalDutyStatusEnum } from '../../utils'
import { ProfessionalPreviewCard } from './ProfessionalPreviewCard'
import type { IAgendaResourceHeaderProps } from './types'

/**
 * Day-view column header that opens an operational preview of the professional.
 * Mouse uses a short hover delay; keyboard opens on focus; touch toggles on tap.
 */
export const AgendaResourceHeader = ({
  resource,
  isDense = false,
  onProfessionalSelect
}: IAgendaResourceHeaderProps) => {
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
    clearTimers()
    openTimerRef.current = window.setTimeout(() => {
      setOpen(true)
      openTimerRef.current = null
    }, PROFESSIONAL_PREVIEW_OPEN_DELAY_MS)
  }, [clearTimers])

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
    <div className="flex items-center justify-center py-1">
      <Popover modal={false} open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label={PROFESSIONAL_PREVIEW_COPY.triggerAriaLabel(resource.name)}
            className={cn(
              'flex max-w-full items-center rounded-md text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
              // A narrow column spends its width on the name, not on padding.
              isDense
                ? 'min-h-9 gap-1.5 px-1 py-1'
                : 'min-h-11 gap-2 px-2 py-1.5'
            )}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={scheduleClose}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            <ProfessionalAvatar
              name={resource.name}
              avatarUrl={resource.avatarUrl}
              className={cn(
                'shrink-0',
                isDense ? 'size-6' : 'size-7',
                isOffDuty && 'opacity-60'
              )}
            />
            <span
              className={cn(
                'truncate font-medium',
                isDense ? 'text-xs' : 'text-sm',
                isOffDuty ? 'text-muted-foreground' : 'text-foreground'
              )}
            >
              {resource.name}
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
