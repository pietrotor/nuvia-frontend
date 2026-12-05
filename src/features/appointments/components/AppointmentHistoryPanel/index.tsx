import { DetailPanel } from '@/components/DetailPanel'

import { APPOINTMENT_HISTORY_COPY } from '../../constants'
import { AppointmentListRow } from '../AppointmentListRow'
import type { IAppointmentHistoryPanelProps } from './types'

/** Every closed appointment, newest month first, each row opening the appointment. */
export const AppointmentHistoryPanel = ({
  past,
  perspective,
  timeZone,
  emptyTitle,
  emptyDescription,
  onSelect
}: IAppointmentHistoryPanelProps) => {
  const total = past.reduce((sum, group) => sum + group.appointments.length, 0)

  if (total === 0) {
    return (
      <DetailPanel title={APPOINTMENT_HISTORY_COPY.historyTitle}>
        <div className="flex flex-col gap-0.5 px-5 pb-5">
          <p className="text-sm font-medium text-foreground">{emptyTitle}</p>
          <p className="text-pretty text-sm text-muted-foreground">
            {emptyDescription}
          </p>
        </div>
      </DetailPanel>
    )
  }

  return (
    <DetailPanel
      title={APPOINTMENT_HISTORY_COPY.historyTitle}
      description={APPOINTMENT_HISTORY_COPY.historyDescription}
      count={total}
    >
      <div className="flex flex-col">
        {past.map(group => (
          <section key={group.key} aria-label={group.label}>
            <p className="bg-muted/40 px-5 py-1.5 text-xs font-medium text-muted-foreground">
              {group.label}
            </p>
            <ul className="divide-y divide-border">
              {group.appointments.map(appointment => (
                <AppointmentListRow
                  key={appointment.id}
                  appointment={appointment}
                  perspective={perspective}
                  timeZone={timeZone}
                  onSelect={onSelect}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </DetailPanel>
  )
}
