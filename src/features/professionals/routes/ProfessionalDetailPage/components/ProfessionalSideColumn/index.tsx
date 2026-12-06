import { Button, Pencil, Skeleton, Smartphone } from 'design-system-eduno'
import { Link } from 'react-router-dom'

import { DetailPanel } from '@/components/DetailPanel'
import { WeeklySchedule } from '@/components/WeeklySchedule'
import { WeeklyScheduleSkeleton } from '@/components/WeeklySchedule/Skeleton'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { formatMoney } from '@/utils/formatMoney'
import { resolveRoutePath } from '@/utils/resolveRoutePath'

import { ProfessionalCalendarPanel } from '../../../../components/ProfessionalCalendarPanel'
import { ContactStatusBadge } from '../../../../components/ProfessionalNotificationsSection'
import { PROFESSIONALS_COPY } from '../../../../constants'
import { useProfessionalNotifications } from '../../../../services'
import { ProfessionalServicesSkeleton } from '../../Skeleton'
import type { IProfessionalSideColumnProps } from './types'

const NoticesPanel = ({
  professionalId,
  onOpenSettings
}: Pick<IProfessionalSideColumnProps, 'professionalId' | 'onOpenSettings'>) => {
  const copy = PROFESSIONALS_COPY.detail.notices
  const query = useProfessionalNotifications({ id: professionalId })
  const subscription = query.data?.subscriptions[0] ?? null

  return (
    <DetailPanel
      title={copy.title}
      action={
        subscription ? (
          <Button
            size="sm"
            variant="ghost"
            className="-my-1.5 -mr-2"
            onClick={onOpenSettings}
          >
            {copy.manage}
          </Button>
        ) : null
      }
    >
      <div className="px-5 pb-5">
        {query.isLoading ? (
          <Skeleton className="h-10 w-full" aria-hidden />
        ) : subscription ? (
          <div className="flex items-start gap-3">
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
            >
              <Smartphone className="size-4" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
              <p className="min-w-0 truncate text-sm font-medium text-foreground">
                {subscription.displayName}
                <span className="ml-1.5 font-normal tabular-nums text-muted-foreground">
                  {subscription.maskedPhone}
                </span>
              </p>
              <ContactStatusBadge
                status={subscription.contactStatus}
                copy={PROFESSIONALS_COPY.notifications}
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-3">
            <p className="text-pretty text-sm text-muted-foreground">
              {copy.none}
            </p>
            <Button size="sm" variant="outline" onClick={onOpenSettings}>
              <Smartphone className="size-4" />
              {copy.configure}
            </Button>
          </div>
        )}
      </div>
    </DetailPanel>
  )
}

/**
 * The fixed facts about her, read next to the agenda: when she works, what she does and
 * whether she hears about her bookings. Each card links to the place it is changed.
 */
export const ProfessionalSideColumn = ({
  professionalId,
  weeklyHours,
  isScheduleLoading,
  branchName,
  today,
  services,
  isServicesLoading,
  onEditSchedule,
  onOpenSettings
}: IProfessionalSideColumnProps) => {
  const copy = PROFESSIONALS_COPY.detail

  return (
    <>
      <DetailPanel
        title={copy.week}
        description={branchName ? copy.weekAt(branchName) : undefined}
        action={
          onEditSchedule ? (
            <Button
              size="sm"
              variant="ghost"
              className="-my-1.5 -mr-2"
              onClick={onEditSchedule}
            >
              <Pencil className="size-4" />
              {copy.editSchedule}
            </Button>
          ) : null
        }
      >
        <div className="px-3 pb-3">
          {isScheduleLoading ? (
            <WeeklyScheduleSkeleton />
          ) : weeklyHours ? (
            <WeeklySchedule
              weeklyHours={weeklyHours}
              closedLabel={copy.closed}
              today={today}
              todayLabel={copy.facts.today}
            />
          ) : (
            <p className="text-pretty px-2 pb-2 text-sm text-muted-foreground">
              {copy.noAssignment}
            </p>
          )}
        </div>
      </DetailPanel>

      <DetailPanel
        title={copy.services}
        description={copy.servicesHint}
        count={isServicesLoading ? undefined : services.length}
      >
        {isServicesLoading ? (
          <div className="px-5 pb-5">
            <ProfessionalServicesSkeleton />
          </div>
        ) : services.length === 0 ? (
          <div className="flex flex-col items-start gap-3 px-5 pb-5">
            <p className="text-sm text-muted-foreground">{copy.noServices}</p>
            <Button size="sm" variant="outline" asChild>
              <Link to={resolveRoutePath(AppRoutesEnum.SERVICES)}>
                {copy.openCatalog}
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-border border-t border-border">
            {services.map(service => (
              <li
                key={service.id}
                className="flex items-baseline justify-between gap-3 px-5 py-2.5"
              >
                <span className="min-w-0 truncate text-sm text-foreground">
                  {service.name}
                </span>
                <span className="flex shrink-0 items-baseline gap-2 text-xs tabular-nums">
                  <span className="text-muted-foreground">
                    {service.durationMinutes} min
                  </span>
                  <span className="font-medium text-foreground">
                    {formatMoney(service.price)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </DetailPanel>

      <NoticesPanel
        professionalId={professionalId}
        onOpenSettings={onOpenSettings}
      />

      <ProfessionalCalendarPanel professionalId={professionalId} />
    </>
  )
}
