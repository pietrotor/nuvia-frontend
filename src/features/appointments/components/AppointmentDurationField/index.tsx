import { Input } from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useMemo, useState } from 'react'

import { cn } from '@/utils/cn'

import { APPOINTMENT_DURATION_COPY } from '../../constants'
import {
  durationOptions,
  snapDurationMinutes
} from '../../utils/appointmentDuration'
import type { IAppointmentDurationFieldProps } from './types'

/**
 * How long this booking lasts, which in the panel is not always what the catalog says: the
 * professional is running late, or has nothing after this one. The lengths that are one
 * tap away sit around the catalog value, in the same chips the free hours are picked with,
 * because both answer the same question — and the hour it ends at is right above them,
 * since that is what the person on the phone is being told.
 *
 * WhatsApp never gets here: the agent always books the catalog length.
 */
export const AppointmentDurationField = ({
  startsAt,
  durationMinutes,
  timeZone,
  catalogDurationMinutes,
  onChange,
  disabled = false
}: IAppointmentDurationFieldProps) => {
  const [isPickingEnd, setIsPickingEnd] = useState(false)

  const options = useMemo(
    () =>
      durationOptions({
        catalogMinutes: catalogDurationMinutes,
        currentMinutes: durationMinutes
      }),
    [catalogDurationMinutes, durationMinutes]
  )

  const start = startsAt ? DateTime.fromISO(startsAt, { zone: timeZone }) : null
  const end = start?.plus({ minutes: durationMinutes }) ?? null

  const handleEndChange = (value: string) => {
    if (!start || !value) return

    const [hours, minutes] = value.split(':').map(Number)
    if (Number.isNaN(hours) || Number.isNaN(minutes)) return

    const nextEnd = start.set({
      hour: hours,
      minute: minutes,
      second: 0,
      millisecond: 0
    })
    const nextMinutes = Math.round(nextEnd.diff(start, 'minutes').minutes)

    // An earlier hour would be an appointment that ends before it starts.
    if (nextMinutes <= 0) return

    onChange(snapDurationMinutes(nextMinutes))
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <p className="text-sm font-medium text-foreground">
          {APPOINTMENT_DURATION_COPY.label}
        </p>
        {start && end && (
          <p className="text-sm tabular-nums text-muted-foreground">
            {APPOINTMENT_DURATION_COPY.range(
              start.toFormat('HH:mm'),
              end.toFormat('HH:mm')
            )}
          </p>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label={APPOINTMENT_DURATION_COPY.optionsAriaLabel}
        className="flex flex-wrap gap-2"
      >
        {options.map(minutes => {
          const isSelected = minutes === durationMinutes

          return (
            <button
              key={minutes}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onChange(minutes)}
              className={cn(
                'rounded-md border px-3 py-2 text-sm tabular-nums transition-colors disabled:opacity-50',
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background hover:bg-accent'
              )}
            >
              {APPOINTMENT_DURATION_COPY.minutes(minutes)}
            </button>
          )
        })}
      </div>

      {catalogDurationMinutes != null && (
        <p className="text-xs text-muted-foreground">
          {APPOINTMENT_DURATION_COPY.catalogHint(catalogDurationMinutes)}
        </p>
      )}

      {/* Same escape hatch as the free hours: the chips cover the usual half hour either
       * way, and anything longer is typed. */}
      {start &&
        (isPickingEnd ? (
          <div className="flex flex-col gap-1">
            <Input
              label={APPOINTMENT_DURATION_COPY.endLabel}
              type="time"
              value={end ? end.toFormat('HH:mm') : ''}
              onChange={event => handleEndChange(event.target.value)}
              disabled={disabled}
            />
            <p className="text-xs text-muted-foreground">
              {APPOINTMENT_DURATION_COPY.endHint}
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsPickingEnd(true)}
            disabled={disabled}
            className="self-start text-sm font-medium text-primary hover:underline"
          >
            {APPOINTMENT_DURATION_COPY.customTrigger}
          </button>
        ))}
    </div>
  )
}
