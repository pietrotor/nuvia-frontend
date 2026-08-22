import { useCallback, useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import type { IClient } from '@/features/clients'
import type { IProfessional } from '@/features/professionals'
import type { IService, IServiceBookingQuestion } from '@/features/services'
import { useNotifications } from '@/hooks/useNotifications'
import { fromBusinessWallClock } from '@/utils/fromBusinessWallClock'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { BOOKED_MESSAGE } from '../../constants'
import { useBookAppointment } from '../../services/useBookAppointment'
import { AppointmentStatusEnum } from '../../types'

export interface IAppointmentFormValues {
  client: IClient | null
  serviceId: string
  professionalId: string
  /** Day being looked at, as a wall-clock Date. */
  date: Date
  /** The chosen slot as the UTC instant the API takes, null until one is picked. */
  startsAt: string | null
  /**
   * Length of this booking in minutes. Defaults to the service catalog; staff may
   * shorten or stretch it before saving.
   */
  durationMinutes: number
  /** Answers keyed by booking question id. */
  answers: Record<string, string>
}

export interface IAppointmentFormOrigin {
  date: Date
  professionalId?: string
  /**
   * Wall-clock start of the calendar selection. Converted to a UTC instant with the
   * business timezone so the API sees the same minute the owner clicked.
   *
   * Only the start: how long a drag was says nothing about how long the service takes,
   * and the catalog is the one that answers that.
   */
  startsAt?: Date
  /**
   * True when the drawer opened from a grid selection: professional and hour stay fixed
   * until the owner unlocks them.
   */
  lockSlot?: boolean
  /**
   * Pre-selected when the agenda has a single service in focus: booking that service is
   * why the filter is on.
   */
  serviceId?: string
}

interface IUseAppointmentFormInput {
  services: IService[]
  professionals: IProfessional[]
  /** Branch the appointment is booked at. Undefined lets the API resolve the only one. */
  branchId?: string
  timeZone: string
  /** Where the drawer was opened from: an empty slot of the grid, or the button. */
  origin: IAppointmentFormOrigin
  onBooked: () => void
}

export interface IUseAppointmentFormResult {
  form: ReturnType<typeof useForm<IAppointmentFormValues>>
  values: IAppointmentFormValues
  /** Null until a service is chosen. Carries the deposit rule and the catalog default. */
  service: IService | null
  /** Active booking questions for the chosen service, in display order. */
  bookingQuestions: IServiceBookingQuestion[]
  /**
   * Only the people who actually perform the chosen service: offering the rest would end
   * in a booking the API refuses.
   */
  eligibleProfessionals: IProfessional[]
  /**
   * When the slot is locked to a professional, only the services they perform. Otherwise
   * the full catalogue — the professional filter then follows the chosen service.
   */
  eligibleServices: IService[]
  isSlotLocked: boolean
  unlockSlot: () => void
  setProfessionalId: (professionalId: string) => void
  setServiceId: (serviceId: string) => void
  setDate: (date: Date) => void
  setStartsAt: (startsAt: string) => void
  setDurationMinutes: (durationMinutes: number) => void
  setAnswer: (questionId: string, value: string) => void
  submit: () => void
  isPending: boolean
  canSubmit: boolean
}

/**
 * Placeholder while no service has been chosen. Nobody sees it: the duration field only
 * appears once there is a service, and the service overwrites it.
 */
const FALLBACK_DURATION_MINUTES = 60

const activeQuestions = (service: IService | null): IServiceBookingQuestion[] =>
  [...(service?.bookingQuestions ?? [])]
    .filter(question => question.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)

const answersComplete = (
  questions: IServiceBookingQuestion[],
  answers: Record<string, string>
): boolean =>
  questions.every(question => {
    if (!question.isRequired) return true
    return Boolean(answers[question.id]?.trim())
  })

/**
 * Holds the state of booking from the panel. It lives apart from the drawer so the rules
 * about what invalidates a chosen hour are written once, in one place, instead of being
 * spread across the handlers of the form.
 */
export const useAppointmentForm = ({
  services,
  professionals,
  branchId,
  timeZone,
  origin,
  onBooked
}: IUseAppointmentFormInput): IUseAppointmentFormResult => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()

  const initialStartsAt = origin.startsAt
    ? fromBusinessWallClock(origin.startsAt, timeZone)
    : null

  const initialService =
    origin.serviceId != null
      ? (services.find(({ id }) => id === origin.serviceId) ?? null)
      : null

  const [isSlotLocked, setIsSlotLocked] = useState(
    Boolean(origin.lockSlot && origin.professionalId && initialStartsAt)
  )

  const form = useForm<IAppointmentFormValues>({
    defaultValues: {
      client: null,
      serviceId: initialService?.id ?? '',
      professionalId: origin.professionalId ?? '',
      date: origin.date,
      startsAt: initialStartsAt,
      durationMinutes:
        initialService?.durationMinutes ?? FALLBACK_DURATION_MINUTES,
      answers: {}
    }
  })

  const { control, setValue, handleSubmit, clearErrors, setError } = form

  /*
   * `useWatch` and not `watch()`: the latter hands back a function the React compiler
   * cannot memoize, so it gives up on optimising this whole hook. Field by field, because
   * watching the whole form widens every value to optional.
   */
  const client = useWatch({ control, name: 'client' })
  const serviceId = useWatch({ control, name: 'serviceId' })
  const professionalId = useWatch({ control, name: 'professionalId' })
  const date = useWatch({ control, name: 'date' })
  const startsAt = useWatch({ control, name: 'startsAt' })
  const durationMinutes = useWatch({ control, name: 'durationMinutes' })
  const answers = useWatch({ control, name: 'answers' })

  const values: IAppointmentFormValues = useMemo(
    () => ({
      client,
      serviceId,
      professionalId,
      date,
      startsAt,
      durationMinutes,
      answers: answers ?? {}
    }),
    [client, serviceId, professionalId, date, startsAt, durationMinutes, answers]
  )

  const eligibleServices = useMemo(() => {
    if (!isSlotLocked || !values.professionalId) return services

    return services.filter(({ professionalIds }) =>
      professionalIds.includes(values.professionalId)
    )
  }, [isSlotLocked, services, values.professionalId])

  const service = useMemo(
    () => services.find(({ id }) => id === values.serviceId) ?? null,
    [services, values.serviceId]
  )

  const bookingQuestions = useMemo(() => activeQuestions(service), [service])

  const eligibleProfessionals = useMemo(
    () =>
      service
        ? professionals.filter(({ id }) => service.professionalIds.includes(id))
        : professionals,
    [professionals, service]
  )

  const bookMutation = useBookAppointment({
    config: {
      onSuccess: appointment => {
        addSuccessNotification(
          BOOKED_MESSAGE[
            appointment.status === AppointmentStatusEnum.PENDING_DEPOSIT
              ? AppointmentStatusEnum.PENDING_DEPOSIT
              : AppointmentStatusEnum.CONFIRMED
          ]
        )
        onBooked()
      },
      // The API already wrote the reason, in Spanish and for this business. A slot taken
      // in the meantime arrives here too, and the list refreshes on its own.
      onError: error => addErrorNotification(getApiError(error).message)
    }
  })

  const unlockSlot = useCallback(() => setIsSlotLocked(false), [])

  const setServiceId = useCallback(
    (nextServiceId: string) => {
      setValue('serviceId', nextServiceId)
      setValue('answers', {})
      clearErrors(['serviceId', 'answers'])

      const next = services.find(({ id }) => id === nextServiceId)

      // The service says how long it takes, always: a 90-minute service starts at 90,
      // whatever was dragged on the grid, and staff shortens it from there if it applies.
      if (next) setValue('durationMinutes', next.durationMinutes)

      if (isSlotLocked) return

      // Another length needs different free hours.
      setValue('startsAt', null)

      // Whoever is on screen may not perform it, and the API would refuse the booking.
      if (next && !next.professionalIds.includes(professionalId)) {
        setValue('professionalId', next.professionalIds[0] ?? '')
      }
    },
    [setValue, clearErrors, services, professionalId, isSlotLocked]
  )

  const setProfessionalId = useCallback(
    (nextProfessionalId: string) => {
      setValue('professionalId', nextProfessionalId)
      setValue('startsAt', null)
      clearErrors(['professionalId', 'startsAt'])
    },
    [setValue, clearErrors]
  )

  const setDate = useCallback(
    (nextDate: Date) => {
      setValue('date', nextDate)
      setValue('startsAt', null)
    },
    [setValue]
  )

  const setStartsAt = useCallback(
    (nextStartsAt: string) => {
      setValue('startsAt', nextStartsAt)
      clearErrors('startsAt')
    },
    [setValue, clearErrors]
  )

  const setDurationMinutes = useCallback(
    (nextDuration: number) => {
      setValue('durationMinutes', nextDuration)
      clearErrors('durationMinutes')

      // A different length means a different free-slot list, unless the hour is locked
      // from the grid and the owner only wants to stretch or shrink this booking.
      if (!isSlotLocked) setValue('startsAt', null)
    },
    [setValue, clearErrors, isSlotLocked]
  )

  const setAnswer = useCallback(
    (questionId: string, value: string) => {
      setValue('answers', { ...form.getValues('answers'), [questionId]: value })
      clearErrors(`answers.${questionId}`)
    },
    [form, setValue, clearErrors]
  )

  const submit = handleSubmit(
    ({
      client,
      serviceId,
      professionalId,
      startsAt,
      durationMinutes,
      answers
    }) => {
      if (!client) {
        setError('client', { message: MESSAGE_VALIDATION_ERRORS.required })
      }
      if (!serviceId) {
        setError('serviceId', { message: MESSAGE_VALIDATION_ERRORS.required })
      }
      if (!professionalId) {
        setError('professionalId', { message: MESSAGE_VALIDATION_ERRORS.required })
      }
      if (!startsAt) {
        setError('startsAt', { message: MESSAGE_VALIDATION_ERRORS.required })
      }
      if (durationMinutes < 15) {
        setError('durationMinutes', {
          message: MESSAGE_VALIDATION_ERRORS.numberRange(15, 1440)
        })
      }

      const questions = activeQuestions(
        services.find(({ id }) => id === serviceId) ?? null
      )

      questions.forEach(question => {
        if (question.isRequired && !answers[question.id]?.trim()) {
          setError(`answers.${question.id}`, {
            message: MESSAGE_VALIDATION_ERRORS.required
          })
        }
      })

      if (
        !client ||
        !startsAt ||
        !serviceId ||
        !professionalId ||
        durationMinutes < 15 ||
        !answersComplete(questions, answers)
      ) {
        return
      }

      bookMutation.mutate({
        clientId: client.id,
        professionalId,
        serviceId,
        startsAt,
        branchId,
        durationMinutes,
        answers: questions
          .map(question => ({
            questionId: question.id,
            value: answers[question.id]?.trim() ?? ''
          }))
          .filter(answer => answer.value.length > 0)
      })
    }
  )

  return {
    form,
    values,
    service,
    bookingQuestions,
    eligibleProfessionals,
    eligibleServices,
    isSlotLocked,
    unlockSlot,
    setProfessionalId,
    setServiceId,
    setDate,
    setStartsAt,
    setDurationMinutes,
    setAnswer,
    submit,
    isPending: bookMutation.isPending,
    canSubmit: Boolean(
      values.client &&
        values.serviceId &&
        values.professionalId &&
        values.startsAt &&
        values.durationMinutes >= 15 &&
        answersComplete(bookingQuestions, values.answers)
    )
  }
}
