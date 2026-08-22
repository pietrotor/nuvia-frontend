import {
  Alert,
  Button,
  CalendarDays,
  Clock,
  ErrorField,
  Smartphone,
  Sparkles,
  User
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useState, type ReactNode } from 'react'

import { DrawerLayerId, StackedDrawer } from '@/components'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { cn } from '@/utils/cn'
import { whatsappLink } from '@/utils/contactLinks'
import { formatMoney } from '@/utils/formatMoney'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'
import {
  AGENDA_COPY,
  APPOINTMENT_ACTION_META,
  APPOINTMENT_DURATION_COPY,
  APPOINTMENT_STATUS_META,
  DEPOSIT_AT_RISK_MESSAGE,
  appointmentStatusLabel
} from '../../constants'
import { useAppointmentActions } from '../../hooks/useAppointmentActions'
import { useAppointment } from '../../services/useAppointment'
import {
  AppointmentActionEnum,
  AppointmentStatusEnum,
  type IAppointment
} from '../../types'
import { availableActions } from '../../utils/availableActions'
import { AppointmentDurationField } from '../AppointmentDurationField'
import { ConfirmActionDialog } from '../ConfirmActionDialog'
import { DepositReceiptSection } from '../DepositReceiptSection'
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

const freshestDepositState = (
  snapshot: IAppointment | null,
  fetched: IAppointment | undefined
): IAppointment | null => {
  if (!snapshot) return fetched ?? null
  if (!fetched) return snapshot
  if (Boolean(snapshot.depositVerifiedAt) !== Boolean(fetched.depositVerifiedAt))
    return fetched.depositVerifiedAt ? fetched : snapshot
  if (snapshot.hasDepositReceipt !== fetched.hasDepositReceipt)
    return fetched.hasDepositReceipt ? fetched : snapshot
  if (snapshot.depositReceiptReceivedAt && fetched.depositReceiptReceivedAt) {
    return Date.parse(fetched.depositReceiptReceivedAt) >
      Date.parse(snapshot.depositReceiptReceivedAt)
      ? fetched
      : snapshot
  }
  if (snapshot.status !== fetched.status) {
    if (snapshot.status === AppointmentStatusEnum.PENDING_DEPOSIT) return fetched
    if (fetched.status === AppointmentStatusEnum.PENDING_DEPOSIT) return snapshot
  }
  return snapshot
}

export const AppointmentDetailDrawer = ({
  appointment: appointmentSnapshot,
  professionals,
  services,
  timeZone,
  branchId,
  isLoading = false,
  onClose
}: IAppointmentDetailDrawerProps) => {
  const appointmentQuery = useAppointment({
    id: appointmentSnapshot?.id ?? null
  })
  const appointment = freshestDepositState(
    appointmentSnapshot,
    appointmentQuery.data
  )
  const { countryCode } = useBusinessCountry()
  const [pendingAction, setPendingAction] =
    useState<AppointmentActionEnum | null>(null)
  /** Minutes being tried out, and null whenever nobody is changing the length. */
  const [draftDuration, setDraftDuration] = useState<number | null>(null)
  const [hasSubmittedDuration, setHasSubmittedDuration] = useState(false)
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
    /* Same root shape as the loaded branch so the Drawer keeps its identity when the
     * appointment arrives: a different root would remount the sheet and replay its
     * entrance animation over the skeleton. */
    return (
      <>
        <StackedDrawer
          layerId={DrawerLayerId.AppointmentDetail}
          open={overlay.isOpen}
          onOpenChange={open => !open && close()}
          title="Cargando la cita…"
          size="sm"
        >
          <div aria-busy="true">
            <AppointmentDetailDrawerSkeleton />
          </div>
        </StackedDrawer>
      </>
    )
  }

  if (!appointment) return null

  const bookingContact = appointment.bookingContact ?? appointment.client
  const bookingAnswers = appointment.bookingAnswers ?? []
  const clientName = appointment.client.name ?? AGENDA_COPY.unnamedClient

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
      <StackedDrawer
        layerId={DrawerLayerId.AppointmentDetail}
        open={overlay.isOpen}
        onOpenChange={open => !open && close()}
        title={clientName}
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
            {appointmentStatusLabel(appointment)}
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
                  onChange={next => {
                    setDraftDuration(next)
                    setHasSubmittedDuration(false)
                  }}
                  disabled={isPending}
                />
                <ErrorField
                  error={
                    hasSubmittedDuration && draftDuration < 15
                      ? MESSAGE_VALIDATION_ERRORS.numberRange(15, 1440)
                      : undefined
                  }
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
                    onClick={() => {
                      setHasSubmittedDuration(true)
                      if (draftDuration < 15) return
                      changeDuration({
                        id: appointment.id,
                        startsAt: appointment.startsAt,
                        durationMinutes: draftDuration
                      })
                    }}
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
              {appointment.client.phoneE164 ? (
                <a
                  href={whatsappLink(appointment.client.phoneE164)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary underline-offset-2 hover:underline"
                >
                  <PhoneDisplay
                    phoneE164={appointment.client.phoneE164}
                    businessCountry={countryCode}
                  />
                </a>
              ) : (
                <PhoneDisplay phoneE164={null} businessCountry={countryCode} />
              )}
            </DetailRow>

            {bookingContact.id !== appointment.client.id && (
              <DetailRow icon={<User className="size-4" />} label="Quién reservó">
                {AGENDA_COPY.bookedBy(
                  bookingContact.name ?? AGENDA_COPY.unnamedClient
                )}
              </DetailRow>
            )}

            {bookingAnswers.length > 0 && (
              <DetailRow
                icon={<Sparkles className="size-4" />}
                label={AGENDA_COPY.bookingAnswers}
              >
                <ul className="flex flex-col gap-2">
                  {bookingAnswers.map(answer => (
                    <li key={`${answer.questionId ?? answer.prompt}-${answer.value}`}>
                      <p className="text-xs font-normal text-muted-foreground">
                        {answer.prompt}
                      </p>
                      <p>
                        {answer.kind === 'yes_no'
                          ? answer.value === 'no'
                            ? 'No'
                            : 'Sí'
                          : answer.value}
                      </p>
                    </li>
                  ))}
                </ul>
              </DetailRow>
            )}
          </div>

          {appointment.depositAmount && (
            <DepositReceiptSection appointment={appointment} />
          )}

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
      </StackedDrawer>

      <ConfirmActionDialog
        isOpen={Boolean(confirming && !confirming.opensPanel)}
        question={
          confirming
            ? confirming.question({
                clientName,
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
