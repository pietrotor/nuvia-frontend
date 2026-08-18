import {
  AlertTriangle,
  CalendarDays,
  Check,
  HandCoins,
  RotateCcw,
  X
} from 'design-system-eduno'
import type { ComponentType } from 'react'

import { AppointmentStatusEnum } from '../../types'

interface IAppointmentStatusIcon {
  /**
   * Second, non-colour channel for the status. A shape survives both colour blindness and
   * a column too narrow for the label, which is the one thing a coloured bar cannot do.
   */
  icon: ComponentType<{ className?: string }>
  /** Hue of the graphic, so the colour rides on the icon and the label stays legible. */
  tone: string
}

/**
 * Kept apart from `APPOINTMENT_STATUS_META` on purpose: that module is words and Tailwind
 * classes, and pure functions like `toProfessionalPreview` read it. Importing a React icon
 * library there drags the whole design system — stylesheet included — into every unit test
 * that touches an appointment.
 *
 * The shapes are picked to be told apart at 12px: what is missing (money), what is coming
 * (a calendar), what is done (a tick), what went wrong (a triangle), what was called off
 * (a cross) and what went back to the pool (a turn).
 */
export const APPOINTMENT_STATUS_ICONS: Record<
  AppointmentStatusEnum,
  IAppointmentStatusIcon
> = {
  [AppointmentStatusEnum.PENDING_DEPOSIT]: {
    icon: HandCoins,
    tone: 'text-warning-foreground'
  },
  [AppointmentStatusEnum.CONFIRMED]: { icon: CalendarDays, tone: 'text-info' },
  [AppointmentStatusEnum.ATTENDED]: { icon: Check, tone: 'text-success' },
  [AppointmentStatusEnum.NO_SHOW]: {
    icon: AlertTriangle,
    tone: 'text-destructive'
  },
  [AppointmentStatusEnum.CANCELLED]: { icon: X, tone: 'text-muted-foreground' },
  [AppointmentStatusEnum.RELEASED]: {
    icon: RotateCcw,
    tone: 'text-muted-foreground'
  }
}
