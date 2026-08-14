import { Alert, Button, Drawer, Selector } from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useMemo } from 'react'
import { Controller } from 'react-hook-form'

import { DetailSection } from '@/components'
import { ClientCombobox } from '@/features/clients'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { formatMoney } from '@/utils/formatMoney'

import { APPOINTMENT_FORM_COPY, REQUIRES_DEPOSIT_NOTICE } from '../../constants'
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
  const overlay = useAnimatedOverlay({ onClose })
  const {
    form,
    values,
    service,
    eligibleProfessionals,
    eligibleServices,
    isSlotLocked,
    unlockSlot,
    setProfessionalId,
    setServiceId,
    setDate,
    setStartsAt,
    setDurationMinutes,
    submit,
    isPending,
    canSubmit
  } = useAppointmentForm({
    services,
    professionals,
    branchId,
    timeZone,
    origin,
    onBooked: overlay.close
  })

  const serviceOptions = useMemo(
    () =>
      eligibleServices.map(({ id, name, durationMinutes, price }) => ({
        value: id,
        label: `${name} · ${durationMinutes} min · ${formatMoney(price)}`
      })),
    [eligibleServices]
  )

  /*
   * What is about to be booked, or the one thing still missing. It is why the button is
   * off, which is the question anybody asks when a button is off.
   */
  const summary = useMemo(() => {
    if (!values.client) return APPOINTMENT_FORM_COPY.missingClient
    if (!service) return APPOINTMENT_FORM_COPY.missingService
    if (!values.startsAt) return APPOINTMENT_FORM_COPY.missingSlot

    const start = DateTime.fromISO(values.startsAt, { zone: timeZone })

    return APPOINTMENT_FORM_COPY.ready(
      start.toFormat('HH:mm'),
      start.plus({ minutes: values.durationMinutes }).toFormat('HH:mm'),
      formatMoney(service.price)
    )
  }, [values.client, values.startsAt, values.durationMinutes, service, timeZone])

  return (
    <Drawer
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={APPOINTMENT_FORM_COPY.title}
      description={APPOINTMENT_FORM_COPY.description}
      size="xl"
      footer={
        <div className="flex w-full items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            {summary}
          </p>

          <div className="flex flex-none gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={overlay.close}
              disabled={isPending}
            >
              {APPOINTMENT_FORM_COPY.back}
            </Button>
            {/* Disabled while the request is in flight: a double click books twice. */}
            <Button
              type="button"
              onClick={submit}
              disabled={!canSubmit || isPending}
              isLoading={isPending}
            >
              {APPOINTMENT_FORM_COPY.submit}
            </Button>
          </div>
        </div>
      }
    >
      <form
        onSubmit={event => {
          event.preventDefault()
          submit()
        }}
        className="flex flex-col gap-5"
      >
        {/* Whoever is being attended comes first: everything below narrows down for her. */}
        <Controller
          control={form.control}
          name="client"
          render={({ field }) => (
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
                <div className="flex min-w-0 flex-col">
                  <p className="truncate text-base font-semibold text-foreground">
                    {field.value.name}
                  </p>
                  <p className="text-sm tabular-nums text-muted-foreground">
                    {field.value.phoneE164}
                  </p>
                </div>
              ) : (
                <ClientCombobox
                  value={field.value}
                  onChange={field.onChange}
                  disabled={isPending}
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
          />

          {service?.requiresDeposit && (
            <Alert variant="default">{REQUIRES_DEPOSIT_NOTICE}</Alert>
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
              professionalName={
                professionals.find(({ id }) => id === values.professionalId)
                  ?.name ?? '—'
              }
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
        </DetailSection>
      </form>
    </Drawer>
  )
}

/**
 * The hour that came from the grid, as a read-out instead of as three controls: it was
 * already chosen by clicking the calendar. How long it lasts is not repeated here — that
 * is the duration field, right below.
 */
const LockedSlotSummary = ({
  professionalName,
  date,
  startsAt,
  timeZone
}: ILockedSlotSummaryProps) => {
  const when = startsAt
    ? DateTime.fromISO(startsAt, { zone: timeZone })
    : DateTime.fromJSDate(date, { zone: timeZone })

  return (
    <div className="flex min-w-0 flex-col">
      {startsAt && (
        <p className="text-base font-semibold tabular-nums text-foreground">
          {when.toFormat('HH:mm')}
        </p>
      )}
      <p className="truncate text-sm text-muted-foreground">
        {when.setLocale('es').toFormat("cccc d 'de' LLLL")} ·{' '}
        {APPOINTMENT_FORM_COPY.withProfessional(professionalName)}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        {APPOINTMENT_FORM_COPY.slotRecheck}
      </p>
    </div>
  )
}
