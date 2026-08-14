import { useCallback } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { fromBusinessWallClock } from '@/utils/fromBusinessWallClock'
import { getApiError } from '@/utils/getApiError'

import { SCHEDULE_BLOCK_MESSAGES, WHOLE_BUSINESS } from '../../constants'
import { useCreateScheduleBlock } from '../../services/useCreateScheduleBlock'
import { atTimeOfDay, toTimeOfDay } from '../../utils/timeOfDay'

export interface IScheduleBlockFormValues {
  /** `WHOLE_BUSINESS` closes the schedule of the whole team. */
  professionalId: string
  /** Day being blocked, as a wall-clock Date. */
  date: Date
  /** `HH:mm`, the wall clock of the business. */
  startTime: string
  endTime: string
  reason: string
}

interface IUseScheduleBlockFormInput {
  timeZone: string
  /** The stretch that was picked on the grid, as wall-clock Dates. */
  origin: { start: Date; end: Date; professionalId?: string }
  onCreated: () => void
}

export interface IUseScheduleBlockFormResult {
  form: ReturnType<typeof useForm<IScheduleBlockFormValues>>
  values: IScheduleBlockFormValues
  setProfessionalId: (professionalId: string) => void
  setDate: (date: Date) => void
  setReason: (reason: string) => void
  submit: () => void
  isPending: boolean
  /** False while the range makes no sense, which the API would reject anyway. */
  canSubmit: boolean
}

/**
 * Holds the state of blocking a stretch of the schedule. The times are handled as the wall
 * clock of the business and only become instants on submit, in one place: that is the step
 * where a timezone mistake silently blocks the wrong hour.
 */
export const useScheduleBlockForm = ({
  timeZone,
  origin,
  onCreated
}: IUseScheduleBlockFormInput): IUseScheduleBlockFormResult => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()

  const form = useForm<IScheduleBlockFormValues>({
    defaultValues: {
      professionalId: origin.professionalId ?? WHOLE_BUSINESS,
      date: origin.start,
      startTime: toTimeOfDay(origin.start),
      endTime: toTimeOfDay(origin.end),
      reason: ''
    }
  })

  const { control, setValue, handleSubmit } = form

  const professionalId = useWatch({ control, name: 'professionalId' })
  const date = useWatch({ control, name: 'date' })
  const startTime = useWatch({ control, name: 'startTime' })
  const endTime = useWatch({ control, name: 'endTime' })
  const reason = useWatch({ control, name: 'reason' })

  const createMutation = useCreateScheduleBlock({
    config: {
      onSuccess: () => {
        addSuccessNotification(SCHEDULE_BLOCK_MESSAGES.created)
        onCreated()
      },
      onError: error => addErrorNotification(getApiError(error).message)
    }
  })

  const submit = handleSubmit(values => {
    createMutation.mutate({
      professionalId:
        values.professionalId === WHOLE_BUSINESS ? null : values.professionalId,
      startsAt: fromBusinessWallClock(
        atTimeOfDay(values.date, values.startTime),
        timeZone
      ),
      endsAt: fromBusinessWallClock(
        atTimeOfDay(values.date, values.endTime),
        timeZone
      ),
      reason: values.reason.trim() || null
    })
  })

  return {
    form,
    values: { professionalId, date, startTime, endTime, reason },
    setProfessionalId: useCallback(
      (next: string) => setValue('professionalId', next),
      [setValue]
    ),
    setDate: useCallback((next: Date) => setValue('date', next), [setValue]),
    setReason: useCallback(
      (next: string) => setValue('reason', next),
      [setValue]
    ),
    submit,
    isPending: createMutation.isPending,
    // `HH:mm` compares as text, so an end before the start is caught before travelling.
    canSubmit: Boolean(startTime && endTime && startTime < endTime)
  }
}
