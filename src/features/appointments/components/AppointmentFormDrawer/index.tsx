import {
  Alert,
  Button,
  Check,
  ErrorField,
  Input,
  Label,
  Selector
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useMemo } from 'react'
import { Controller } from 'react-hook-form'

import { DetailSection, DrawerLayerId, StackedDrawer } from '@/components'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import { InitialsAvatar } from '@/components/table-cells'
import { ClientCombobox } from '@/features/clients'
import { ProfessionalAvatar } from '@/features/professionals'
import { BookingQuestionKindEnum } from '@/features/services'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { formatMoney } from '@/utils/formatMoney'
import {
  AGENDA_COPY,
  APPOINTMENT_FORM_COPY,
  REQUIRES_DEPOSIT_NOTICE
} from '../../constants'
import { useAppointmentForm } from '../../hooks/useAppointmentForm'
import { AppointmentDurationField } from '../AppointmentDurationField'
import { SlotPicker } from '../SlotPicker'
import type {
  IAppointmentFormDrawerProps,
  ILockedSlotSummaryProps
} from './types'

/** Hairline between sections: one grouping device, and never a box inside the drawer. */
const SECTION_DIVIDER = 'border-t border-border pt-5 first:border-t-0 first:pt-0'

/**
 * Books from the panel: the walk-in at the counter and the client who called instead of
 * writing. Three questions in the order they are asked at the desk — who, what, when —
 * and the length of the appointment is part of the last one: the catalog answers it, and
 * staff may shorten or stretch it before saving (WhatsApp never can).
 *
 * Opening from a calendar selection locks the professional and start time; Cambiar unlocks
 * them so the owner can pick something else without leaving the drawer.
 */
export const AppointmentFormDrawer = ({
  services,
  professionals,
  timeZone,
  branchId,
  origin,
  onClose
}: IAppointmentFormDrawerProps) => {
  const { countryCode } = useBusinessCountry()
  const overlay = useAnimatedOverlay({ onClose })
  const {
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
    isPending
  } = useAppointmentForm({
    services,
    professionals,
    branchId,
    timeZone,
    origin,
    onBooked: overlay.close
  })

  const yesNoOptions = useMemo(
    () => [
      { value: 'yes', label: APPOINTMENT_FORM_COPY.yes },
      { value: 'no', label: APPOINTMENT_FORM_COPY.no }
    ],
    []
  )

  const serviceOptions = useMemo(
    () =>
      eligibleServices.map(({ id, name, durationMinutes, price }) => ({
        value: id,
        label: `${name} · ${durationMinutes} min · ${formatMoney(price)}`
      })),
    [eligibleServices]
  )

  const selectedProfessional = useMemo(
    () =>
      professionals.find(({ id }) => id === values.professionalId) ?? undefined,
    [professionals, values.professionalId]
  )

  const currentStep = !values.client ? 0 : !service ? 1 : 2
  const formSteps = [
    {
      label: APPOINTMENT_FORM_COPY.client,
      isComplete: Boolean(values.client)
    },
    {
      label: APPOINTMENT_FORM_COPY.service,
      isComplete: Boolean(service)
    },
    {
      label: APPOINTMENT_FORM_COPY.when,
      isComplete: Boolean(values.startsAt)
    }
  ]

  /*
   * What is about to be booked, or the one thing still missing. It is why the button is
   * off, which is the question anybody asks when a button is off.
   */
  const summary = useMemo(() => {
    if (!values.client) return APPOINTMENT_FORM_COPY.missingClient
    if (!service) return APPOINTMENT_FORM_COPY.missingService
    if (
      bookingQuestions.some(
        question =>
          question.isRequired && !values.answers[question.id]?.trim()
      )
    ) {
      return APPOINTMENT_FORM_COPY.missingAnswers
    }
    if (!values.startsAt) return APPOINTMENT_FORM_COPY.missingSlot

    const start = DateTime.fromISO(values.startsAt, { zone: timeZone })

    return APPOINTMENT_FORM_COPY.ready(
      start.toFormat('HH:mm'),
      start.plus({ minutes: values.durationMinutes }).toFormat('HH:mm'),
      formatMoney(service.price)
    )
  }, [
    values.client,
    values.startsAt,
    values.durationMinutes,
    values.answers,
    service,
    bookingQuestions,
    timeZone
  ])

  return (
    <StackedDrawer
      layerId={DrawerLayerId.AppointmentForm}
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={APPOINTMENT_FORM_COPY.title}
      description={APPOINTMENT_FORM_COPY.description}
      size="xl"
      footer={
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="min-w-0 text-sm leading-relaxed text-muted-foreground sm:truncate">
            {summary}
          </p>

          <div className="grid flex-none grid-cols-2 gap-2 sm:flex">
            <Button
              type="button"
              variant="ghost"
              onClick={overlay.close}
              disabled={isPending}
            >
              {APPOINTMENT_FORM_COPY.back}
            </Button>
            {/* Disabled while the request is in flight: a double click books twice. */}
            <Button
              type="button"
              onClick={submit}
              disabled={isPending}
              isLoading={isPending}
            >
              {APPOINTMENT_FORM_COPY.submit}
            </Button>
          </div>
        </div>
      }
    >
      <form
        noValidate
        onSubmit={event => {
          event.preventDefault()
          submit()
        }}
        className="flex flex-col gap-5"
      >
        <ol
          aria-label="Progreso de la nueva cita"
          className="grid grid-cols-3 gap-2 rounded-lg bg-muted/40 p-3"
        >
          {formSteps.map((step, index) => {
            const isCurrent = index === currentStep

            return (
              <li
                key={step.label}
                aria-current={isCurrent ? 'step' : undefined}
                className="flex min-w-0 items-center gap-2"
              >
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${
                    step.isComplete
                      ? 'bg-primary text-primary-foreground'
                      : isCurrent
                        ? 'bg-background text-primary ring-1 ring-inset ring-primary'
                        : 'bg-background text-muted-foreground'
                  }`}
                >
                  {step.isComplete ? (
                    <Check aria-hidden className="size-3.5" />
                  ) : (
                    index + 1
                  )}
                </span>
                <span
                  className={`truncate text-xs font-medium ${
                    isCurrent || step.isComplete
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  }`}
                >
                  {step.label}
                </span>
              </li>
            )
          })}
        </ol>

        {/* Whoever is being attended comes first: everything below narrows down for her. */}
        <Controller
          control={form.control}
          name="client"
          render={({ field, fieldState }) => (
            <DetailSection
              title={APPOINTMENT_FORM_COPY.client}
              className={SECTION_DIVIDER}
              action={
                field.value && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => field.onChange(null)}
                    disabled={isPending}
                  >
                    {APPOINTMENT_FORM_COPY.change}
                  </Button>
                )
              }
            >
              {field.value ? (
                <div className="flex min-w-0 items-center gap-3">
                  <InitialsAvatar
                    name={field.value.name}
                    className="size-10 text-sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold text-foreground">
                      {field.value.name ?? AGENDA_COPY.unnamedClient}
                    </p>
                    <PhoneDisplay
                      phoneE164={field.value.phoneE164}
                      businessCountry={countryCode}
                      className="text-sm text-muted-foreground"
                    />
                  </div>
                </div>
              ) : (
                <ClientCombobox
                  value={field.value}
                  onChange={client => {
                    field.onChange(client)
                    form.clearErrors('client')
                  }}
                  disabled={isPending}
                  error={fieldState.error?.message}
                  hasError={Boolean(fieldState.error)}
                />
              )}
            </DetailSection>
          )}
        />

        <DetailSection
          title={APPOINTMENT_FORM_COPY.service}
          className={SECTION_DIVIDER}
        >
          <Selector
            options={serviceOptions}
            value={values.serviceId}
            onValueChange={setServiceId}
            placeholder={
              isSlotLocked && serviceOptions.length === 0
                ? APPOINTMENT_FORM_COPY.noServicesForProfessional
                : APPOINTMENT_FORM_COPY.servicePlaceholder
            }
            error={form.formState.errors.serviceId?.message}
            hasError={Boolean(form.formState.errors.serviceId)}
          />

          {service?.requiresDeposit && (
            <Alert variant="default">{REQUIRES_DEPOSIT_NOTICE}</Alert>
          )}

          {bookingQuestions.length > 0 && (
            <div className="mt-4 flex flex-col gap-3">
              <p className="text-sm font-medium text-foreground">
                {APPOINTMENT_FORM_COPY.bookingQuestions}
              </p>
              {bookingQuestions.map(question => (
                <div key={question.id} className="flex flex-col gap-1.5">
                  <Label htmlFor={`booking-answer-${question.id}`}>
                    {question.prompt}
                    {question.isRequired ? ' *' : ''}
                  </Label>
                  {question.kind === BookingQuestionKindEnum.YES_NO ? (
                    <Selector
                      options={yesNoOptions}
                      value={values.answers[question.id] ?? ''}
                      onValueChange={value => setAnswer(question.id, value)}
                      placeholder={APPOINTMENT_FORM_COPY.yes}
                      error={
                        form.formState.errors.answers?.[question.id]?.message
                      }
                      hasError={Boolean(
                        form.formState.errors.answers?.[question.id]
                      )}
                    />
                  ) : (
                    <Input
                      id={`booking-answer-${question.id}`}
                      value={values.answers[question.id] ?? ''}
                      onChange={event =>
                        setAnswer(question.id, event.target.value)
                      }
                      disabled={isPending}
                      error={
                        form.formState.errors.answers?.[question.id]?.message
                      }
                      hasError={Boolean(
                        form.formState.errors.answers?.[question.id]
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </DetailSection>

        <DetailSection
          title={APPOINTMENT_FORM_COPY.when}
          className={SECTION_DIVIDER}
          action={
            isSlotLocked && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={unlockSlot}
                disabled={isPending}
              >
                {APPOINTMENT_FORM_COPY.change}
              </Button>
            )
          }
        >
          {isSlotLocked ? (
            <LockedSlotSummary
              professional={selectedProfessional}
              date={values.date}
              startsAt={values.startsAt}
              timeZone={timeZone}
            />
          ) : (
            <SlotPicker
              professionals={eligibleProfessionals}
              professionalId={values.professionalId}
              serviceId={values.serviceId || null}
              date={values.date}
              timeZone={timeZone}
              branchId={branchId}
              durationMinutes={
                values.serviceId ? values.durationMinutes : undefined
              }
              value={values.startsAt}
              onProfessionalChange={setProfessionalId}
              onDateChange={setDate}
              onChange={setStartsAt}
            />
          )}

          <ErrorField
            error={
              form.formState.errors.professionalId?.message ??
              form.formState.errors.startsAt?.message
            }
          />

          {/* Part of the same question, and only once the service said how long this
           * normally takes: without it there is nothing to shorten or stretch. */}
          {values.serviceId && (
            <AppointmentDurationField
              startsAt={values.startsAt}
              durationMinutes={values.durationMinutes}
              timeZone={timeZone}
              catalogDurationMinutes={service?.durationMinutes}
              onChange={setDurationMinutes}
              disabled={isPending}
            />
          )}
          <ErrorField error={form.formState.errors.durationMinutes?.message} />
        </DetailSection>
      </form>
    </StackedDrawer>
  )
}

/**
 * The hour that came from the grid, as a read-out instead of as three controls: it was
 * already chosen by clicking the calendar. How long it lasts is not repeated here — that
 * is the duration field, right below.
 */
const LockedSlotSummary = ({
  professional,
  date,
  startsAt,
  timeZone
}: ILockedSlotSummaryProps) => {
  const when = startsAt
    ? DateTime.fromISO(startsAt, { zone: timeZone })
    : DateTime.fromJSDate(date, { zone: timeZone })

  return (
    <div className="flex min-w-0 items-center gap-3">
      {professional ? (
        <ProfessionalAvatar
          name={professional.name}
          avatarUrl={professional.avatarUrl}
          className="size-10"
          fallbackClassName="text-xs"
        />
      ) : null}

      <div className="min-w-0">
        {startsAt && (
          <p className="text-base font-semibold tabular-nums text-foreground">
            {when.toFormat('HH:mm')}
          </p>
        )}
        <p className="truncate text-sm text-muted-foreground">
          {when.setLocale('es').toFormat("cccc d 'de' LLLL")} ·{' '}
          {APPOINTMENT_FORM_COPY.withProfessional(professional?.name ?? '—')}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {APPOINTMENT_FORM_COPY.slotRecheck}
        </p>
      </div>
    </div>
  )
}
