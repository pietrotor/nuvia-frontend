import { useEffect } from 'react'

import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import { AgendaViewEnum } from '../../types'
import { shiftAgendaPeriod } from '../../utils/shiftAgendaPeriod'
import type { IUseAgendaShortcutsInput } from './types'

/** Letters of the Spanish word, so the key matches the label on screen. */
export const AGENDA_SHORTCUT_KEYS = {
  previous: '←',
  next: '→',
  today: 'H',
  newAppointment: 'N',
  [AgendaViewEnum.DAY]: 'D',
  [AgendaViewEnum.WEEK]: 'S',
  [AgendaViewEnum.MONTH]: 'M'
} as const

const VIEW_BY_KEY: Record<string, AgendaViewEnum> = {
  d: AgendaViewEnum.DAY,
  s: AgendaViewEnum.WEEK,
  m: AgendaViewEnum.MONTH
}

/**
 * A receptionist walks the week with the keyboard while she is on the phone, and reaching
 * for the mouse to move one day is the slow part. Nothing here is the only way to do
 * anything: every shortcut has a visible button, and the button says the key in its tooltip.
 */
const isTyping = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false

  return (
    target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
  )
}

/**
 * A drawer, dialog or popover is a conversation of its own: the arrows belong to whatever
 * is inside it, not to the grid underneath.
 */
const isOverlayOpen = (): boolean =>
  Boolean(document.querySelector('[role="dialog"][data-state="open"]'))

export const useAgendaShortcuts = ({
  date,
  view,
  timeZone,
  isEnabled = true,
  onDateChange,
  onViewChange,
  onNewAppointment
}: IUseAgendaShortcutsInput) => {
  useEffect(() => {
    if (!isEnabled) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (isTyping(event.target) || isOverlayOpen()) return

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault()
          onDateChange(shiftAgendaPeriod({ date, view, steps: -1 }))
          return
        case 'ArrowRight':
          event.preventDefault()
          onDateChange(shiftAgendaPeriod({ date, view, steps: 1 }))
          return
        default:
          break
      }

      const key = event.key.toLowerCase()

      if (key === 'h') {
        event.preventDefault()
        onDateChange(toBusinessWallClock(new Date(), timeZone))
        return
      }

      if (key === 'n') {
        event.preventDefault()
        onNewAppointment()
        return
      }

      const nextView = VIEW_BY_KEY[key]
      if (nextView) {
        event.preventDefault()
        onViewChange(nextView)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    date,
    view,
    timeZone,
    isEnabled,
    onDateChange,
    onViewChange,
    onNewAppointment
  ])
}
