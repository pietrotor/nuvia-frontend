import { CalendarDays, ChevronRight } from 'design-system-eduno'
import { DateTime } from 'luxon'

import { DetailPanel } from '@/components/DetailPanel'
import { capitalize } from '@/utils/capitalize'

import { APPOINTMENT_HISTORY_COPY } from '../../constants'
import { appointmentCounterpart } from '../../utils/appointmentCounterpart'
import {
  AppointmentListRow,
  AppointmentStatusPill
} from '../AppointmentListRow'
import type { IUpcomingAppointmentsPanelProps } from './types'

const OpenHint = () => (
  <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
    {APPOINTMENT_HISTORY_COPY.open}
    <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
  </span>
)

/**
 * The question a ficha is opened for: what comes next. The closest appointment gets the
 * only tinted block on the page; when nothing is booked, the card says so and offers the
 * way to fix it instead of disappearing.
 */
export const UpcomingAppointmentsPanel = ({
  upcoming,
  perspective,
  timeZone,
  emptyTitle,
  emptyDescription,
  emptyAction,
  onSelect
}: IUpcomingAppointmentsPanelProps) => {
  const [next, ...rest] = upcoming

  if (!next) {
    return (
      <DetailPanel title={APPOINTMENT_HISTORY_COPY.upcomingTitle}>
        <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-center">
          <span
            aria-hidden
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"
          >
            <CalendarDays className="size-5" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="text-sm font-medium text-foreground">{emptyTitle}</p>
            <p className="text-pretty text-sm text-muted-foreground">
              {emptyDescription}
            </p>
          </div>
          {emptyAction}
        </div>
      </DetailPanel>
    )
  }

  const when = DateTime.fromISO(next.startsAt, { zone: timeZone }).setLocale(
    'es'
  )

  return (
    <DetailPanel
      title={APPOINTMENT_HISTORY_COPY.upcomingTitle}
      count={upcoming.length}
    >
      <div className="px-3 pb-3">
        <button
          type="button"
          onClick={() => onSelect(next)}
          aria-label={APPOINTMENT_HISTORY_COPY.openAppointment(
            next.service.name,
            when.toFormat("d 'de' LLLL, HH:mm")
          )}
          className="group flex w-full items-start gap-4 rounded-lg bg-primary/5 p-4 text-left transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:items-center"
        >
          <span className="flex size-14 shrink-0 flex-col items-center justify-center rounded-lg bg-card shadow-surface sm:size-16">
            <span className="text-xs font-semibold uppercase leading-none text-primary">
              {when.toFormat('LLL')}
            </span>
            <span className="mt-1 text-2xl font-semibold tabular-nums leading-none text-foreground">
              {when.toFormat('dd')}
            </span>
          </span>

          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-xs font-medium text-primary">
              {APPOINTMENT_HISTORY_COPY.next}
            </span>
            <span className="truncate text-base font-semibold text-foreground">
              {next.service.name}
            </span>
            <span className="text-sm text-muted-foreground">
              {capitalize(when.toFormat("cccc d 'de' LLLL"))}
              <span aria-hidden className="px-1.5 text-muted-foreground/50">
                ·
              </span>
              <span className="tabular-nums">{when.toFormat('HH:mm')}</span>
              <span aria-hidden className="px-1.5 text-muted-foreground/50">
                ·
              </span>
              {APPOINTMENT_HISTORY_COPY.withPerson(
                appointmentCounterpart(next, perspective)
              )}
            </span>
            <span className="mt-2 flex items-center gap-3 sm:hidden">
              <AppointmentStatusPill appointment={next} />
              <OpenHint />
            </span>
          </span>

          <span className="hidden shrink-0 items-center gap-3 sm:flex">
            <AppointmentStatusPill appointment={next} />
            <OpenHint />
          </span>
        </button>
      </div>

      {rest.length > 0 ? (
        <ul className="divide-y divide-border border-t border-border">
          {rest.map(appointment => (
            <AppointmentListRow
              key={appointment.id}
              appointment={appointment}
              perspective={perspective}
              timeZone={timeZone}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : null}
    </DetailPanel>
  )
}
