import { Button, EmptyState, ErrorField } from 'design-system-eduno'
import { useMemo, useState } from 'react'

import { DetailSection, DrawerLayerId, StackedDrawer } from '@/components'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { toBusinessWallClock } from '@/utils/toBusinessWallClock'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { AGENDA_COPY, RESCHEDULE_FORM_COPY } from '../../constants'
import { minutesBetweenIso } from '../../utils/appointmentDuration'
import { eligibleProfessionals } from '../../utils/eligibleProfessionals'
import { AppointmentDurationField } from '../AppointmentDurationField'
import { SlotPicker } from '../SlotPicker'
import type { IRescheduleAppointmentDrawerProps } from './types'

/**
 * Moves an appointment without dragging it, which is how a change agreed over the phone
 * gets recorded. Choosing a different professional here hands the client over: the API
 * accepts both changes in the same call. Duration defaults to the span the appointment
 * already has; staff may change it before confirming.
 *
 * Only the people who perform the service are offered: handing the client to anybody else
 * is a move the API refuses, and finding that out after picking an hour is too late.
 */
export const RescheduleAppointmentDrawer = ({
  appointment,
  professionals,
  services,
  timeZone,
  branchId,
  isPending,
  onSubmit,
  onClose
}: IRescheduleAppointmentDrawerProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const [professionalId, setProfessionalId] = useState(
    appointment.professional.id
  )
  const [date, setDate] = useState(() =>
    toBusinessWallClock(appointment.startsAt, timeZone)
  )
  const [startsAt, setStartsAt] = useState<string | null>(null)
  const [durationMinutes, setDurationMinutes] = useState(() =>
    minutesBetweenIso(appointment.startsAt, appointment.endsAt)
  )
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const eligible = useMemo(
    () =>
      eligibleProfessionals({
        professionals,
        services,
        serviceId: appointment.service.id
      }),
    [professionals, services, appointment.service.id]
  )

  /* Derived and not corrected in state: the catalogue can arrive after the drawer opened,
   * and whoever it rules out has to stop being the choice on screen without a round trip
   * through an effect. */
  const chosenProfessionalId = eligible.some(({ id }) => id === professionalId)
    ? professionalId
    : ''

  const isHandover = chosenProfessionalId !== appointment.professional.id
  const mustHandOver = !eligible.some(
    ({ id }) => id === appointment.professional.id
  )
  // Silent when the whole team performs it: there is no absence to explain.
  const notice = mustHandOver
    ? RESCHEDULE_FORM_COPY.handoverRequired(appointment.professional.name)
    : eligible.length < professionals.length
      ? RESCHEDULE_FORM_COPY.onlyEligible(appointment.service.name)
      : null

  return (
    <StackedDrawer
      layerId={DrawerLayerId.AppointmentReschedule}
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={RESCHEDULE_FORM_COPY.title}
      description={`${appointment.client.name ?? AGENDA_COPY.unnamedClient} · ${appointment.service.name}`}
      size="sm"
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button
            variant="outline"
            onClick={overlay.close}
            disabled={isPending}
          >
            {RESCHEDULE_FORM_COPY.back}
          </Button>
          <Button
            disabled={isPending}
            isLoading={isPending}
            onClick={() => {
              setHasSubmitted(true)
              if (
                startsAt &&
                chosenProfessionalId &&
                durationMinutes >= 15
              ) {
              onSubmit({
                id: appointment.id,
                startsAt,
                professionalId: isHandover ? chosenProfessionalId : undefined,
                durationMinutes
              })
              }
            }}
          >
            {RESCHEDULE_FORM_COPY.submit}
          </Button>
        </div>
      }
    >
      <DetailSection title={RESCHEDULE_FORM_COPY.when}>
        {eligible.length === 0 ? (
          <EmptyState
            title={RESCHEDULE_FORM_COPY.noEligibleTitle}
            description={RESCHEDULE_FORM_COPY.noEligibleDescription}
          />
        ) : (
          <>
            {notice ? (
              <p className="text-sm text-muted-foreground">{notice}</p>
            ) : null}

            <SlotPicker
              professionals={eligible}
              professionalId={chosenProfessionalId}
              serviceId={appointment.service.id}
              date={date}
              timeZone={timeZone}
              branchId={branchId}
              durationMinutes={durationMinutes}
              value={startsAt}
              onProfessionalChange={next => {
                setProfessionalId(next)
                // The hours of another person are different ones: the pick starts over.
                setStartsAt(null)
              }}
              onDateChange={next => {
                setDate(next)
                setStartsAt(null)
              }}
              onChange={setStartsAt}
            />
            <ErrorField
              error={
                hasSubmitted && (!startsAt || !chosenProfessionalId)
                  ? MESSAGE_VALIDATION_ERRORS.required
                  : undefined
              }
            />

            <AppointmentDurationField
              startsAt={startsAt}
              durationMinutes={durationMinutes}
              timeZone={timeZone}
              catalogDurationMinutes={appointment.service.durationMinutes}
              onChange={next => {
                setDurationMinutes(next)
                // Another length is another list of free hours.
                setStartsAt(null)
              }}
              disabled={isPending}
            />
            <ErrorField
              error={
                hasSubmitted && durationMinutes < 15
                  ? MESSAGE_VALIDATION_ERRORS.numberRange(15, 1440)
                  : undefined
              }
            />
          </>
        )}
      </DetailSection>
    </StackedDrawer>
  )
}
