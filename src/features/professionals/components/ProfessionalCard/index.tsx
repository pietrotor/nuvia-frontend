import { Button, ChevronRight, Pencil, Trash2 } from 'design-system-eduno'
import { Link } from 'react-router-dom'

import { StatusBadge } from '@/components/StatusBadge'
import { WeekStrip } from '@/components/WeekStrip'
import type { IBranchProfessional } from '@/features/branches'
import type { TWeekday } from '@/types/schedule.types'
import { WEEKDAYS } from '@/types/schedule.types'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'
import { cn } from '@/utils/cn'

import { PROFESSIONALS_COPY } from '../../constants'
import { ProfessionalAvatar } from '../ProfessionalAvatar'

/** Past this many, the names stop being a list and start being a wall of text. */
const VISIBLE_SERVICES = 3

interface IProfessionalCardProps {
  professional: IBranchProfessional
  serviceNames: string[]
  today: TWeekday
  onEdit: () => void
  onDeactivate: () => void
}

/**
 * One person of the team. A row would fit the same four fields, but the question here is
 * "¿quién atiende hoy y qué hace?" over five or six people, not a comparison of a long
 * catalogue — so the photo leads, the shift of today is the headline, and the week is a
 * shape underneath. The whole card opens the ficha; editar and desactivar stay above it as
 * real buttons, never behind a hover.
 */
export const ProfessionalCard = ({
  professional,
  serviceNames,
  today,
  onEdit,
  onDeactivate
}: IProfessionalCardProps) => {
  const { isActive, weeklyHours } = professional
  const todayShift = weeklyHours[today]
  const openDays = WEEKDAYS.filter(day => weeklyHours[day] !== null).length
  const visibleServices = serviceNames.slice(0, VISIBLE_SERVICES)
  const hiddenServices = serviceNames.length - visibleServices.length

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-4 rounded-lg border border-border bg-card p-5',
        'transition-[border-color,box-shadow] duration-200 hover:border-foreground/20 hover:shadow-sm',
        !isActive && 'bg-muted/30'
      )}
    >
      <header className="flex items-start gap-4">
        <ProfessionalAvatar
          name={professional.name}
          avatarUrl={professional.avatarUrl}
          className={cn('size-24 shrink-0', !isActive && 'opacity-60')}
          fallbackClassName="text-xl"
        />

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-foreground">
            <Link
              to={resolveRoutePath(AppRoutesEnum.PROFESSIONAL_DETAIL, {
                professionalId: professional.id
              })}
              aria-label={PROFESSIONALS_COPY.card.openDetail(professional.name)}
              className="rounded-sm after:absolute after:inset-0 after:rounded-lg group-hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {professional.name}
            </Link>
          </h3>

          <p className="mt-1 truncate text-xs text-muted-foreground">
            {PROFESSIONALS_COPY.detail.summary(serviceNames.length, openDays)}
          </p>

          {/* Someone off the book has no "today": the shift would read as a promise the
              agenda is not going to keep. */}
          {isActive ? (
            <p
              className={cn(
                'mt-3 text-sm tabular-nums',
                todayShift
                  ? 'font-semibold text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              {todayShift
                ? PROFESSIONALS_COPY.card.todayShift(
                    todayShift.start,
                    todayShift.end
                  )
                : PROFESSIONALS_COPY.card.todayClosed}
            </p>
          ) : (
            <div className="mt-3">
              <StatusBadge isActive={false} />
            </div>
          )}
        </div>

        <ChevronRight
          aria-hidden
          className="mt-1 size-4 shrink-0 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </header>

      <WeekStrip
        weeklyHours={weeklyHours}
        today={today}
        closedLabel={PROFESSIONALS_COPY.detail.closed}
        isMuted={!isActive}
      />

      <p className="line-clamp-2 text-xs text-muted-foreground">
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

      <div className="relative z-10 mt-auto flex items-center gap-1 border-t border-border pt-4">
        <Button type="button" variant="outline" size="sm" onClick={onEdit}>
          <Pencil className="size-4" />
          {PROFESSIONALS_COPY.card.edit}
        </Button>

        {isActive ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={onDeactivate}
          >
            <Trash2 className="size-4" />
            {PROFESSIONALS_COPY.deactivate}
          </Button>
        ) : null}
      </div>
    </article>
  )
}
