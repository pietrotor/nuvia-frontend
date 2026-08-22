import { ErrorField, Input, Label, Switch } from 'design-system-eduno'
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues
} from 'react-hook-form'

import type { TWeekday, TWeeklyHours } from '@/types/schedule.types'
import { WEEKDAYS } from '@/types/schedule.types'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

const WEEKDAY_LABELS: Record<TWeekday, string> = {
  mon: 'Lunes',
  tue: 'Martes',
  wed: 'Miércoles',
  thu: 'Jueves',
  fri: 'Viernes',
  sat: 'Sábado',
  sun: 'Domingo'
}

const CLOSED_HOURS: TWeeklyHours = {
  mon: null,
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null
}

interface IWeeklyHoursFieldProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  disabled?: boolean
}

/**
 * Seven-day schedule editor. Closed days travel as `null`; open days carry `HH:mm` via
 * the native time input, which opens the phone's picker on mobile.
 */
export const WeeklyHoursField = <T extends FieldValues>({
  control,
  name,
  disabled = false
}: IWeeklyHoursFieldProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={{
        validate: (value: TWeeklyHours) => {
          for (const day of WEEKDAYS) {
            const shift = value?.[day]
            if (!shift) continue
            if (!shift.start || !shift.end) return MESSAGE_VALIDATION_ERRORS.required
            if (shift.end <= shift.start) return MESSAGE_VALIDATION_ERRORS.invalidRange
          }
          return true
        }
      }}
      render={({ field, fieldState }) => {
        const hours = (field.value as TWeeklyHours | undefined) ?? CLOSED_HOURS

        const setDay = (day: TWeekday, next: TWeeklyHours[TWeekday]) => {
          field.onChange({ ...hours, [day]: next })
        }

        return (
          <div className="flex flex-col divide-y divide-border">
            {WEEKDAYS.map(day => {
              const shift = hours[day]
              const isOpen = shift !== null

              return (
                <div
                  key={day}
                  className="flex flex-col gap-2 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center justify-between gap-3 sm:min-w-[9rem]">
                    <Label className="text-sm font-medium">
                      {WEEKDAY_LABELS[day]}
                    </Label>
                    <Switch
                      checked={isOpen}
                      disabled={disabled}
                      onCheckedChange={checked =>
                        setDay(
                          day,
                          checked ? { start: '09:00', end: '19:00' } : null
                        )
                      }
                    />
                  </div>

                  {isOpen && shift ? (
                    <div className="flex items-center gap-2">
                      <Input
                        id={`${String(name)}-${day}-start`}
                        type="time"
                        value={shift.start}
                        disabled={disabled}
                        onChange={event =>
                          setDay(day, { ...shift, start: event.target.value })
                        }
                        className="w-[7.5rem]"
                        hasError={Boolean(fieldState.error)}
                        aria-invalid={Boolean(fieldState.error)}
                      />
                      <span className="text-sm text-muted-foreground">a</span>
                      <Input
                        id={`${String(name)}-${day}-end`}
                        type="time"
                        value={shift.end}
                        disabled={disabled}
                        onChange={event =>
                          setDay(day, { ...shift, end: event.target.value })
                        }
                        className="w-[7.5rem]"
                        hasError={Boolean(fieldState.error)}
                        aria-invalid={Boolean(fieldState.error)}
                      />
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Cerrado</p>
                  )}
                </div>
              )
            })}
            <div className="pt-2">
              <ErrorField error={fieldState.error?.message} />
            </div>
          </div>
        )
      }}
    />
  )
}
