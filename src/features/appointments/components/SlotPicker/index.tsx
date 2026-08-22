import {
  DatePicker,
  EmptyState,
  Input,
  Selector,
  Skeleton
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useMemo, useState } from 'react'

import { ProfessionalAvatar } from '@/features/professionals'
import { cn } from '@/utils/cn'
import { fromBusinessWallClock } from '@/utils/fromBusinessWallClock'

import { useAvailability } from '../../services/useAvailability'
import { atTimeOfDay } from '../../utils/timeOfDay'
import type { ISlotPickerProps } from './types'

const SKELETON_SLOTS = Array.from({ length: 8 }, (_, index) => index)

/**
 * Picks a free hour, and the only way the panel learns which hours are free. The slots
 * always come from the API, which runs the same calculator the agent uses on WhatsApp: a
 * second one here would eventually offer an hour that is already taken.
 *
 * Shared by booking and rescheduling, so both offer exactly the same thing.
 */
export const SlotPicker = ({
  professionals,
  professionalId,
  serviceId,
  date,
  timeZone,
  branchId,
  durationMinutes,
  value,
  onProfessionalChange,
  onDateChange,
  onChange
}: ISlotPickerProps) => {
  const professionalOptions = useMemo(
    () =>
      professionals.map(professional => ({
        value: professional.id,
        label: (
          <span className="flex min-w-0 items-center gap-2.5">
            <ProfessionalAvatar
              name={professional.name}
              avatarUrl={professional.avatarUrl}
              className="size-7"
              fallbackClassName="text-[10px]"
            />
            <span className="truncate">{professional.name}</span>
          </span>
        )
      })),
    [professionals]
  )

  // The whole business day, in instants: the API takes UTC and reads no local hour.
  const dayRange = useMemo(() => {
    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)

    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 0, 0)

    return {
      from: fromBusinessWallClock(startOfDay, timeZone),
      to: fromBusinessWallClock(endOfDay, timeZone)
    }
  }, [date, timeZone])

  const slotsQuery = useAvailability({
    params:
      professionalId && serviceId
        ? {
            professionalId,
            serviceId,
            branchId,
            durationMinutes,
            ...dayRange
          }
        : null
  })

  const slots = slotsQuery.data ?? []

  const [isPickingExactTime, setIsPickingExactTime] = useState(false)

  /*
   * The API lists free hours every fifteen minutes, but it books any hour that is inside
   * the working day and free, so an appointment at 11:10 is a limit of this list and not
   * of the business. An hour that is not on the list is one somebody typed, which is
   * enough to know the field has to stay open on it — no second piece of state.
   */
  const chosenTime = value
    ? DateTime.fromISO(value, { zone: timeZone }).toFormat('HH:mm')
    : ''
  const isExactTime =
    Boolean(value) && !slots.some(slot => slot.startsAt === value)
  const showsExactTime = isPickingExactTime || isExactTime

  const canPickSlots = Boolean(serviceId && professionalId)

  return (
    <div className="flex flex-col gap-4">
      <Selector
        label="Profesional"
        options={professionalOptions}
        value={professionalId}
        onValueChange={onProfessionalChange}
        placeholder="Elegí quién la atiende"
      />

      <DatePicker
        label="Día"
        date={date}
        onChange={next => next && onDateChange(next)}
      />

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-foreground">Horario</p>

        {!canPickSlots ? (
          <p className="text-sm text-muted-foreground">
            Elegí el servicio y la profesional para ver los horarios libres.
          </p>
        ) : slotsQuery.isLoading ? (
          <div
            className="grid grid-cols-3 gap-2 sm:grid-cols-4"
            aria-busy="true"
          >
            {SKELETON_SLOTS.map(index => (
              // Bordered and empty, like the buttons they stand in for: filled blocks
              // read as hours that are already taken.
              <div
                key={index}
                aria-hidden
                className="grid h-9 place-items-center rounded-md border border-border"
              >
                <Skeleton
                  className="h-3 w-10 rounded-sm"
                  style={{ animationDelay: `${index * 60}ms` }}
                />
              </div>
            ))}
          </div>
        ) : slotsQuery.error ? (
          <EmptyState
            title="No pudimos ver los horarios"
            description="Revisá tu conexión y volvé a elegir el día."
          />
        ) : slots.length === 0 ? (
          <EmptyState
            title="No queda nada libre este día"
            description="Probá con otro día o con otra profesional."
          />
        ) : (
          <div
            role="radiogroup"
            aria-label="Horarios disponibles"
            className="grid grid-cols-3 gap-2 sm:grid-cols-4"
          >
            {slots.map(slot => {
              const isSelected = slot.startsAt === value

              return (
                <button
                  key={slot.startsAt}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onChange(slot.startsAt)}
                  className={cn(
                    'rounded-md border px-2 py-2 text-sm transition-colors',
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background hover:bg-accent'
                  )}
                >
                  {DateTime.fromISO(slot.startsAt, { zone: timeZone }).toFormat(
                    'HH:mm'
                  )}
                </button>
              )
            })}
          </div>
        )}

        {/* Also when the list came back empty or broke: those are exactly the moments
         * when squeezing somebody into a ten minute gap is the whole point. */}
        {canPickSlots &&
          !slotsQuery.isLoading &&
          (showsExactTime ? (
            <div className="flex flex-col gap-1">
              <Input
                label="Otro horario"
                type="time"
                value={chosenTime}
                onChange={event =>
                  event.target.value &&
                  onChange(
                    fromBusinessWallClock(
                      atTimeOfDay(date, event.target.value),
                      timeZone
                    )
                  )
                }
              />
              <p className="text-xs text-muted-foreground">
                Confirmamos que esté libre al guardar.
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsPickingExactTime(true)}
              className="self-start text-sm font-medium text-primary hover:underline"
            >
              Otro horario
            </button>
          ))}
      </div>
    </div>
  )
}
