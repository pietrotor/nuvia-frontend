import { Button, ChevronRight, Pencil, Trash2 } from 'design-system-eduno'
import { Link } from 'react-router-dom'

import { StatusBadge } from '@/components/StatusBadge'
import { WeekStrip } from '@/components/WeekStrip'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'
import { cn } from '@/utils/cn'

import { PROFESSIONALS_COPY } from '../../constants'
import { ProfessionalAvatar } from '../ProfessionalAvatar'
import { getAvatarTint } from '../ProfessionalAvatar/utils/getAvatarTint'
import { METRIC_LABEL, METRIC_VALUE, VISIBLE_SERVICES } from './constants'
import type { IProfessionalCardProps } from './types'

/**
 * The card keeps the composition of a profile poster — portrait as the focal point, then
 * the operational facts — but not its weight. A block of colour behind every face turns a
 * grid of six people into six banners, so the identity tint arrives as a halo of light
 * behind the portrait and the definition comes from the shadow of the surface and the white
 * ring framing the photo. Today's shift stays the information headline. The whole card opens
 * the ficha, while editar and desactivar stay as visible controls above that link.
 */
export const ProfessionalCard = ({
  professional,
  serviceNames,
  today,
  appointmentsToday,
  onEdit,
  onDeactivate
}: IProfessionalCardProps) => {
  const { isActive, weeklyHours } = professional
  // Someone off the book has no "today": the shift would read as a promise the agenda is
  // not going to keep.
  const todayShift = isActive ? weeklyHours[today] : null
  const visibleServices = serviceNames.slice(0, VISIBLE_SERVICES)
  const hiddenServices = serviceNames.length - visibleServices.length
  const tint = getAvatarTint(professional.name, !isActive)

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-lg bg-card shadow-surface',
        'transition-[box-shadow,transform] duration-200 ease-out',
        'hover:-translate-y-0.5 hover:shadow-surface-raised',
        !isActive && 'bg-muted/20'
      )}
    >
      {/* Decorative only: the tint lights the top of the surface behind the portrait and
          disappears. A rectangular wash would end in a visible edge across the card — the
          same mistake as the colour block, just paler — so the glow is radial. */}
      <div
        aria-hidden
        className={cn('pointer-events-none absolute inset-0', tint.halo)}
      />

      <div className="relative flex flex-1 flex-col px-5 pb-4 pt-7">
        <ChevronRight
          aria-hidden
          className="absolute right-4 top-4 size-4 text-muted-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5"
        />

        {/* The white ring is what separates the portrait from the glow — the job the dark
            stage used to do, at a fraction of the visual cost. */}
        <div className="mx-auto rounded-full bg-card p-1 shadow-surface">
          <div className="relative">
            <ProfessionalAvatar
              name={professional.name}
              avatarUrl={professional.avatarUrl}
              isMuted={!isActive}
              className={cn('size-20', !isActive && 'opacity-70 grayscale')}
              fallbackClassName="text-xl"
            />

            {todayShift ? (
              <span
                className="absolute bottom-0 right-0 size-4 rounded-full bg-success ring-[3px] ring-card"
                title={PROFESSIONALS_COPY.today.worksToday}
              >
                <span className="sr-only">
                  {PROFESSIONALS_COPY.today.worksToday}
                </span>
              </span>
            ) : null}
          </div>
        </div>

        <div className="mt-3.5 text-center">
          <h3 className="truncate text-lg font-semibold leading-tight tracking-tight text-foreground">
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

          <p className="mx-auto mt-1.5 line-clamp-2 min-h-10 max-w-[18rem] text-xs leading-5 text-muted-foreground">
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

        <div className="mt-5 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className={METRIC_LABEL}>{PROFESSIONALS_COPY.today.label}</p>
            <p
              className={cn(
                METRIC_VALUE,
                todayShift ? 'text-foreground' : 'text-muted-foreground'
              )}
            >
              {todayShift
                ? PROFESSIONALS_COPY.today.shift(
                    todayShift.start,
                    todayShift.end
                  )
                : PROFESSIONALS_COPY.today.closed}
            </p>
          </div>

          {!isActive ? (
            <StatusBadge isActive={false} />
          ) : todayShift && appointmentsToday !== null ? (
            <div className="shrink-0 text-right">
              <p className={METRIC_LABEL}>{PROFESSIONALS_COPY.today.load}</p>
              <p
                className={cn(
                  METRIC_VALUE,
                  appointmentsToday > 0
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                )}
              >
                {appointmentsToday}
              </p>
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className={METRIC_LABEL}>{PROFESSIONALS_COPY.card.week}</p>
          <WeekStrip
            weeklyHours={weeklyHours}
            today={today}
            closedLabel={PROFESSIONALS_COPY.detail.closed}
            label={PROFESSIONALS_COPY.card.weekLabel}
            isMuted={!isActive}
          />
        </div>

        {/* The one line the card spends: it seats the controls as a footer so the ghost
            buttons stop floating in the middle of the surface. */}
        <div className="relative z-10 mt-auto flex items-center justify-center gap-0.5 border-t border-border/70 pt-3">
          <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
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
      </div>
    </article>
  )
}
