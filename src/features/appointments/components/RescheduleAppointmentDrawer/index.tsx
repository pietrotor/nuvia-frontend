import { Button, Drawer } from 'design-system-eduno'
import { useState } from 'react'

import { DetailSection } from '@/components'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import { RESCHEDULE_FORM_COPY } from '../../constants'
import { minutesBetweenIso } from '../../utils/appointmentDuration'
import { AppointmentDurationField } from '../AppointmentDurationField'
import { SlotPicker } from '../SlotPicker'
import type { IRescheduleAppointmentDrawerProps } from './types'

/**
 * Moves an appointment without dragging it, which is how a change agreed over the phone
 * gets recorded. Choosing a different professional here hands the client over: the API
 * accepts both changes in the same call. Duration defaults to the span the appointment
 * already has; staff may change it before confirming.
 */
export const RescheduleAppointmentDrawer = ({
  appointment,
  professionals,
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

  const isHandover = professionalId !== appointment.professional.id

  return (
    <Drawer
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={RESCHEDULE_FORM_COPY.title}
      description={`${appointment.client.name} · ${appointment.service.name}`}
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
            disabled={!startsAt || isPending}
            isLoading={isPending}
            onClick={() =>
              startsAt &&
              onSubmit({
                id: appointment.id,
                startsAt,
                professionalId: isHandover ? professionalId : undefined,
                durationMinutes
              })
            }
          >
            {RESCHEDULE_FORM_COPY.submit}
          </Button>
        </div>
      }
    >
      <DetailSection title={RESCHEDULE_FORM_COPY.when}>
        <SlotPicker
          professionals={professionals}
          professionalId={professionalId}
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
      </DetailSection>
    </Drawer>
  )
}
