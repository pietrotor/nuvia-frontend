import {
  Alert,
  Button,
  CalendarDays,
  Clock,
  Drawer,
  Smartphone,
  Sparkles,
  User
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useState, type ReactNode } from 'react'

import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { cn } from '@/utils/cn'
import { formatMoney } from '@/utils/formatMoney'

import {
  AGENDA_COPY,
  APPOINTMENT_ACTION_META,
  APPOINTMENT_DURATION_COPY,
  APPOINTMENT_STATUS_META,
  DEPOSIT_AT_RISK_MESSAGE
} from '../../constants'
import { useAppointmentActions } from '../../hooks/useAppointmentActions'
import { AppointmentActionEnum } from '../../types'
import { availableActions } from '../../utils/availableActions'
import { AppointmentDurationField } from '../AppointmentDurationField'
import { ConfirmActionDialog } from '../ConfirmActionDialog'
import { RescheduleAppointmentDrawer } from '../RescheduleAppointmentDrawer'
import { AppointmentDetailDrawerSkeleton } from './Skeleton'
import type { IAppointmentDetailDrawerProps } from './types'

interface IDetailRowProps {
  icon: ReactNode
  label: string
  /** Sits at the end of the row, for the one thing that can be changed from here. */
  action?: ReactNode
  children: ReactNode
}

const DetailRow = ({ icon, label, action, children }: IDetailRowProps) => (
  <div className="flex items-start gap-3">
    <span className="mt-0.5 text-muted-foreground">{icon}</span>
    <div className="min-w-0 flex-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="text-sm font-medium text-foreground">{children}</div>
    </div>
    {action}
  </div>
)

export const AppointmentDetailDrawer = ({
  appointment,
  professionals,
  services,
  timeZone,
  branchId,
  isLoading = false,
  onClose
}: IAppointmentDetailDrawerProps) => {
  const [pendingAction, setPendingAction] =
    useState<AppointmentActionEnum | null>(null)
  /** Minutes being tried out, and null whenever nobody is changing the length. */
  const [draftDuration, setDraftDuration] = useState<number | null>(null)
  const overlay = useAnimatedOverlay({
    isOpen: Boolean(appointment) || isLoading,
    onClose
  })

  const {
    run,
    reschedule,
    changeDuration,
    isPending,
    depositAtRisk,
    clearDepositWarning
  } = useAppointmentActions({
    onDone: () => {
      setPendingAction(null)
      setDraftDuration(null)
    }
  })

  const close = () => {
    clearDepositWarning()
    overlay.close()
  }

  if (isLoading) {
    return (
      <Drawer
        open={overlay.isOpen}
        onOpenChange={open => !open && close()}
        title="Cargando la cita…"
        size="sm"
      >
        <div aria-busy="true">
          <AppointmentDetailDrawerSkeleton />
        </div>
      </Drawer>
    )
  }

  if (!appointment) return null

  const status = APPOINTMENT_STATUS_META[appointment.status]
  const start = DateTime.fromISO(appointment.startsAt, {
    zone: timeZone
  }).setLocale('es')
  const end = DateTime.fromISO(appointment.endsAt, { zone: timeZone })
  const time = start.toFormat('HH:mm')
  const durationMinutes = Math.round(
    (Date.parse(appointment.endsAt) - Date.parse(appointment.startsAt)) /
      60_000
  )
  const catalogDuration = appointment.service.durationMinutes
  const durationLabel =
    durationMinutes === catalogDuration
      ? `${durationMinutes} min`
      : `${durationMinutes} min · servicio ${catalogDuration} min`

  const actions = availableActions(appointment.status)
  // Whatever can still be moved can still be shortened: it is the same endpoint, and a
  // finished or cancelled appointment has no hours left to give.
  const canChangeDuration = actions.includes(AppointmentActionEnum.RESCHEDULE)
  const confirming = pendingAction ? APPOINTMENT_ACTION_META[pendingAction] : null

  return (
    <>
      <Drawer
        open={overlay.isOpen}
        onOpenChange={open => !open && close()}
        title={appointment.client.name}
        description={appointment.service.name}
        size="sm"
      >
        <div className="flex flex-col gap-5">
          <span
            className={cn(
              'w-fit rounded-full px-2.5 py-1 text-xs font-semibold',
              status.badge
            )}
          >
            {status.label}
          </span>

          {depositAtRisk && (
            <Alert variant="destructive">{DEPOSIT_AT_RISK_MESSAGE}</Alert>
          )}

          <div className="flex flex-col gap-4">
            <DetailRow icon={<CalendarDays className="size-4" />} label="Cuándo">
              {start.toFormat("cccc d 'de' LLLL")}
            </DetailRow>

            <DetailRow
              icon={<Clock className="size-4" />}
              label="Horario"
              action={
                canChangeDuration &&
                draftDuration === null && (
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={isPending}
                    onClick={() => setDraftDuration(durationMinutes)}
                  >
                    {APPOINTMENT_DURATION_COPY.edit}
                  </Button>
                )
              }
            >
              {time} – {end.toFormat('HH:mm')} · {durationLabel}
            </DetailRow>

            {/* The professional is running late, or has nothing after this one: the hour
             * stays and only the end moves, without going through Reagendar. */}
            {draftDuration !== null && (
              <div className="flex flex-col gap-3 rounded-lg bg-muted/40 px-4 py-3">
                <AppointmentDurationField
                  startsAt={appointment.startsAt}
                  durationMinutes={draftDuration}
                  timeZone={timeZone}
                  catalogDurationMinutes={catalogDuration}
                  onChange={setDraftDuration}
                  disabled={isPending}
                />

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDraftDuration(null)}
                    disabled={isPending}
                    fullWidth
                  >
                    {APPOINTMENT_DURATION_COPY.cancel}
                  </Button>
                  <Button
                    size="sm"
                    isLoading={isPending}
                    disabled={isPending || draftDuration === durationMinutes}
                    onClick={() =>
                      changeDuration({
                        id: appointment.id,
                        startsAt: appointment.startsAt,
                        durationMinutes: draftDuration
                      })
                    }
                    fullWidth
                  >
                    {APPOINTMENT_DURATION_COPY.save}
                  </Button>
                </div>
              </div>
            )}

            <DetailRow icon={<User className="size-4" />} label="Profesional">
              {appointment.professional.name}
            </DetailRow>

            <DetailRow icon={<Sparkles className="size-4" />} label="Servicio">
              <span className="flex flex-wrap items-center gap-x-2">
                {appointment.service.name}
                <span className="text-muted-foreground">
                  {formatMoney(appointment.service.price)}
                </span>
                {appointment.service.requiresDeposit && (
                  <span className="rounded bg-warning/15 px-1.5 py-0.5 text-xs font-medium text-warning-foreground">
                    {AGENDA_COPY.requiresDepositBadge}
                  </span>
                )}
              </span>
            </DetailRow>

            <DetailRow icon={<Smartphone className="size-4" />} label="Contacto">
              <a
                href={`https://wa.me/${appointment.client.phoneE164.replace('+', '')}`}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline-offset-2 hover:underline"
              >
                {appointment.client.phoneE164}
              </a>
            </DetailRow>
          </div>

          {actions.length > 0 && (
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              {actions.map(action => (
                <Button
                  key={action}
                  variant={APPOINTMENT_ACTION_META[action].variant}
                  disabled={isPending}
                  onClick={() => setPendingAction(action)}
                  fullWidth
                >
                  {APPOINTMENT_ACTION_META[action].label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </Drawer>

      <ConfirmActionDialog
        isOpen={Boolean(confirming && !confirming.opensPanel)}
        question={
          confirming
            ? confirming.question({
                clientName: appointment.client.name,
                time
              })
            : ''
        }
        confirmLabel={confirming?.confirmLabel ?? ''}
        variant={confirming?.variant ?? 'default'}
        asksForReason={confirming?.asksForReason}
        isPending={isPending}
        onConfirm={reason =>
          pendingAction && run(appointment.id, pendingAction, reason)
        }
        onClose={() => setPendingAction(null)}
      />

      {pendingAction === AppointmentActionEnum.RESCHEDULE && (
        <RescheduleAppointmentDrawer
          appointment={appointment}
          professionals={professionals}
          services={services}
          timeZone={timeZone}
          branchId={branchId}
          isPending={isPending}
          onSubmit={reschedule}
          onClose={() => setPendingAction(null)}
        />
      )}
    </>
  )
}
