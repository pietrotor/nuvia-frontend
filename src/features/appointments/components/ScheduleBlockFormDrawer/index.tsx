import { Button, DatePicker, Input, Selector } from 'design-system-eduno'
import { useMemo } from 'react'

import { DrawerLayerId, StackedDrawer } from '@/components'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { SCHEDULE_BLOCK_REASONS, WHOLE_BUSINESS } from '../../constants'
import { useScheduleBlockForm } from '../../hooks/useScheduleBlockForm'
import type { IScheduleBlockFormDrawerProps } from './types'

/**
 * Closes a stretch of the schedule. A block is what keeps the agent from offering an hour
 * nobody is going to work, so it is as much part of the agenda as an appointment.
 */
export const ScheduleBlockFormDrawer = ({
  professionals,
  timeZone,
  origin,
  onClose
}: IScheduleBlockFormDrawerProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const { form, values, setProfessionalId, setDate, setReason, submit, isPending } =
    useScheduleBlockForm({ timeZone, origin, onCreated: overlay.close })

  const professionalOptions = useMemo(
    () => [
      { value: WHOLE_BUSINESS, label: 'Todo el negocio' },
      ...professionals.map(({ id, name }) => ({ value: id, label: name }))
    ],
    [professionals]
  )

  return (
    <StackedDrawer
      layerId={DrawerLayerId.ScheduleBlockForm}
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title="Bloquear horario"
      description="Almuerzo, día libre, feriado: las horas bloqueadas dejan de ofrecerse."
      size="sm"
    >
      <form
        noValidate
        onSubmit={event => {
          event.preventDefault()
          submit()
        }}
        className="flex flex-col gap-5"
      >
        <Selector
          label="A quién afecta"
          options={professionalOptions}
          value={values.professionalId}
          onValueChange={setProfessionalId}
        />

        <DatePicker
          label="Día"
          date={values.date}
          onChange={next => next && setDate(next)}
        />

        <div className="flex gap-3">
          <Input
            label="Desde"
            type="time"
            {...form.register('startTime', {
              required: MESSAGE_VALIDATION_ERRORS.required
            })}
            error={form.formState.errors.startTime?.message}
            hasError={Boolean(form.formState.errors.startTime)}
          />
          <Input
            label="Hasta"
            type="time"
            {...form.register('endTime', {
              required: MESSAGE_VALIDATION_ERRORS.required,
              validate: endTime =>
                form.getValues('startTime') < endTime ||
                MESSAGE_VALIDATION_ERRORS.invalidRange
            })}
            error={form.formState.errors.endTime?.message}
            hasError={Boolean(form.formState.errors.endTime)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Input
            label="Motivo"
            value={values.reason}
            onChange={event => setReason(event.target.value)}
            placeholder="Almuerzo, feriado…"
          />

          {/* The five reasons a schedule actually gets closed, one tap away. */}
          <div className="flex flex-wrap gap-1.5">
            {SCHEDULE_BLOCK_REASONS.map(reason => (
              <Button
                key={reason}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setReason(reason)}
              >
                {reason}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <Button
            type="submit"
            disabled={isPending}
            isLoading={isPending}
            fullWidth
          >
            Bloquear
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={overlay.close}
            disabled={isPending}
            fullWidth
          >
            Volver
          </Button>
        </div>
      </form>
    </StackedDrawer>
  )
}
