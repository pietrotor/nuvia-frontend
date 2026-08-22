import {
  Badge,
  Button,
  ChevronRight,
  Pencil,
  RefreshCw,
  Trash2
} from 'design-system-eduno'
import { Link } from 'react-router-dom'

import { BranchIcon } from '@/components/BranchIcon'
import { BranchTag } from '@/components/BranchTag'
import { StatusBadge } from '@/components/StatusBadge'
import { WeekStrip } from '@/components/WeekStrip'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'
import { cn } from '@/utils/cn'

import { PROFESSIONALS_COPY } from '../../constants'
import { canReactivate, toReactivationPlan } from '../../utils/toReactivationPlan'
import { ProfessionalAvatar } from '../ProfessionalAvatar'
import {
  METRIC_LABEL,
  METRIC_SUB,
  METRIC_VALUE,
  VISIBLE_SERVICES
} from './constants'
import type { IProfessionalRowProps } from './types'
import { getTodayShiftSummary } from './utils/getTodayShiftSummary'
import { toWeekStripDayDetails } from './utils/toWeekStripDayDetails'

/**
 * One comparable team row. Identity anchors the left edge, today's operation occupies the
 * middle, and secondary configuration stays at the end. The roster owns the surface.
 */
export const ProfessionalRow = ({
  professional,
  serviceNames,
  today,
  appointmentsToday,
  showBranches,
  selectedBranchId,
  isReactivating = false,
  onEdit,
  onDeactivate,
  onReactivate
}: IProfessionalRowProps) => {
  const selectedAssignment = selectedBranchId
    ? professional.branchAssignments.find(
        assignment => assignment.branchId === selectedBranchId
      )
    : null
  const isAssignmentInactive = Boolean(
    professional.isActive && selectedAssignment && !selectedAssignment.isActive
  )
  const showReactivate = canReactivate(
    toReactivationPlan(professional, selectedBranchId)
  )
  const todaySummary = getTodayShiftSummary(
    professional.scopeAssignments,
    today,
    professional.isActiveInScope
  )
  const dayDetails = toWeekStripDayDetails(professional.scopeAssignments)
  const branchNames = professional.branchAssignments
    .filter(assignment => assignment.isActive)
    .map(assignment => assignment.branchName)
  const visibleServices = serviceNames.slice(0, VISIBLE_SERVICES)
  const hiddenServices = serviceNames.length - visibleServices.length

  return (
    <article
      className={cn(
        'group relative grid grid-cols-2 gap-x-4 gap-y-4 px-4 py-5',
        'transition-colors duration-200 hover:bg-muted/30 sm:px-5',
        '2xl:col-span-full 2xl:grid-cols-subgrid 2xl:items-center',
        !professional.isActiveInScope && 'bg-muted/20'
      )}
    >
      <div className="col-span-2 flex min-w-0 items-center gap-3 2xl:col-span-1">
        <div className="relative shrink-0">
          <ProfessionalAvatar
            name={professional.name}
            avatarUrl={professional.avatarUrl}
            isMuted={!professional.isActiveInScope}
            className={cn(
              'size-14',
              !professional.isActiveInScope && 'opacity-70 grayscale'
            )}
            fallbackClassName="text-base"
          />

          {todaySummary.worksToday ? (
            <span
              className="absolute bottom-0.5 right-0.5 size-3 rounded-full bg-success ring-2 ring-card"
              title={PROFESSIONALS_COPY.today.worksToday}
            >
              <span className="sr-only">
                {PROFESSIONALS_COPY.today.worksToday}
              </span>
            </span>
          ) : null}
        </div>

        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-2">
            <p className="min-w-0 truncate text-base font-semibold leading-5 text-foreground">
              <Link
                to={resolveRoutePath(AppRoutesEnum.PROFESSIONAL_DETAIL, {
                  professionalId: professional.id
                })}
                aria-label={PROFESSIONALS_COPY.card.openDetail(professional.name)}
                className="rounded-sm after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {professional.name}
              </Link>
            </p>

            {!professional.isActive ? (
              <span className="shrink-0">
                <StatusBadge isActive={false} />
              </span>
            ) : isAssignmentInactive ? (
              <Badge variant="outline" className="shrink-0">
                {PROFESSIONALS_COPY.card.outsideBranch}
              </Badge>
            ) : !professional.isActiveInScope ? (
              <Badge variant="outline" className="shrink-0">
                {PROFESSIONALS_COPY.card.noActiveBranch}
              </Badge>
            ) : null}
          </div>

          <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground 2xl:line-clamp-1">
            {serviceNames.length === 0 ? (
              PROFESSIONALS_COPY.card.noServices
            ) : (
              <>
                {visibleServices.join(' · ')}
                {hiddenServices > 0 ? (
                  <span className="text-muted-foreground/70">
                    {' '}
                    {PROFESSIONALS_COPY.card.moreServices(hiddenServices)}
                  </span>
                ) : null}
              </>
            )}
          </p>
        </div>
      </div>

      {/* Where someone works only earns a column while the roster is showing every branch;
        * inside one branch the answer is the same for the whole list. */}
      {showBranches ? (
        <div className="min-w-0 text-right 2xl:text-left">
          <p className={cn(METRIC_LABEL, 'inline-flex items-center gap-1.5')}>
            <BranchIcon className="size-3.5" />
            {PROFESSIONALS_COPY.card.branches(branchNames.length)}
          </p>
          {/* The badge next to the name already says why this is empty; repeating it here
            * would name the same state twice in one row. */}
          <BranchTag
            names={branchNames}
            variant="value"
            emptyLabel={PROFESSIONALS_COPY.card.emptyValue}
            className="pointer-events-none relative z-10 mt-1 w-full justify-end 2xl:justify-start"
          />
        </div>
      ) : null}

      {/* Today is one cell, not two: a bare time range and a bare number each need the other
        * to mean anything. */}
      <div
        className={cn(
          'min-w-0',
          !showBranches && 'col-span-2 2xl:col-span-1'
        )}
      >
        <p className={METRIC_LABEL}>{PROFESSIONALS_COPY.today.label}</p>
        <p
          className={cn(
            METRIC_VALUE,
            todaySummary.worksToday
              ? 'text-foreground'
              : 'text-muted-foreground'
          )}
        >
          {todaySummary.label}
        </p>
        {todaySummary.worksToday && appointmentsToday !== null ? (
          <p className={METRIC_SUB}>
            {appointmentsToday > 0
              ? PROFESSIONALS_COPY.today.appointments(appointmentsToday)
              : PROFESSIONALS_COPY.today.noAppointments}
          </p>
        ) : null}
      </div>

      {/* The days sit above the link overlay so their tooltips work, but the week is not an
        * action: everything around the strip keeps opening the ficha. */}
      <div className="pointer-events-none relative z-10 col-span-2 flex items-center justify-between gap-3 2xl:col-span-1 2xl:block">
        <p className={METRIC_LABEL}>{PROFESSIONALS_COPY.card.week}</p>
        <WeekStrip
          weeklyHours={professional.weeklyHours}
          dayDetails={dayDetails}
          today={today}
          closedLabel={PROFESSIONALS_COPY.detail.closed}
          todayLabel={PROFESSIONALS_COPY.card.todayMark}
          label={PROFESSIONALS_COPY.card.weekLabel}
          isMuted={!professional.isActiveInScope}
          className="pointer-events-auto 2xl:mt-1"
        />
      </div>

      <div className="col-span-2 flex items-center justify-end gap-2 2xl:col-span-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="relative z-10 min-h-11"
          onClick={onEdit}
        >
          <Pencil className="size-4" />
          {PROFESSIONALS_COPY.card.edit}
        </Button>

        {showReactivate ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="relative z-10 min-h-11"
            disabled={isReactivating}
            isLoading={isReactivating}
            onClick={onReactivate}
          >
            {!isReactivating ? <RefreshCw className="size-4" /> : null}
            {PROFESSIONALS_COPY.reactivate}
          </Button>
        ) : professional.isActiveInScope ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="relative z-10 min-h-11 text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={onDeactivate}
          >
            <Trash2 className="size-4" />
            {PROFESSIONALS_COPY.deactivate}
          </Button>
        ) : null}

        <ChevronRight
          aria-hidden
          className="pointer-events-none hidden size-4 text-muted-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5 2xl:block"
        />
      </div>
    </article>
  )
}
