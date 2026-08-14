import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SlidersHorizontal,
  X
} from 'design-system-eduno'
import { useMemo, useState } from 'react'

import { cn } from '@/utils/cn'

import {
  AGENDA_COPY,
  APPOINTMENT_STATUS_META,
  APPOINTMENT_STATUS_ORDER
} from '../../constants'
import { ACTIVE_AGENDA_STATUSES } from '../../hooks/useAgendaFilters'
import type { AppointmentStatusEnum, IAgendaFilterValues } from '../../types'
import { FilterOptionsPanel } from './components/FilterOptionsPanel'
import type { IAgendaFiltersProps } from './types'

const toggleStatus = (
  statuses: AppointmentStatusEnum[],
  status: AppointmentStatusEnum
): AppointmentStatusEnum[] =>
  statuses.includes(status)
    ? statuses.filter(item => item !== status)
    : [...statuses, status]

const countDimensions = (values: IAgendaFilterValues): number =>
  [values.professionalIds, values.serviceIds, values.statuses].filter(
    dimension => dimension.length > 0
  ).length

/**
 * Agenda filters in a wide drawer: professionals and services side by side, each one
 * searchable and scrollable, so a long catalogue reads the same as a short one. Nothing
 * reaches the calendar until "Aplicar", so the grid reloads once.
 */
export const AgendaFilters = ({
  professionals,
  services,
  professionalIds,
  serviceIds,
  statuses,
  onProfessionalIdsChange,
  onServiceIdsChange,
  onStatusesChange,
  onApply
}: IAgendaFiltersProps) => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<IAgendaFilterValues>({
    professionalIds,
    serviceIds,
    statuses
  })

  const handleOpenChange = (next: boolean) => {
    if (next) {
      setDraft({ professionalIds, serviceIds, statuses })
    }
    setOpen(next)
  }

  const professionalOptions = useMemo(
    () =>
      professionals.map(professional => ({
        id: professional.id,
        label: professional.name,
        avatarUrl: professional.avatarUrl
      })),
    [professionals]
  )

  const serviceOptions = useMemo(
    () =>
      services.map(service => ({
        id: service.id,
        label: service.name,
        hint: AGENDA_COPY.filters.duration(service.durationMinutes)
      })),
    [services]
  )

  const activeChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; onRemove: () => void }> = []

    if (professionalIds.length > 0) {
      chips.push({
        key: 'professionals',
        label:
          professionalIds.length === 1
            ? (professionals.find(item => item.id === professionalIds[0])
                ?.name ?? AGENDA_COPY.filters.professionalsSelected(1))
            : AGENDA_COPY.filters.professionalsSelected(professionalIds.length),
        onRemove: () => onProfessionalIdsChange([])
      })
    }

    if (serviceIds.length > 0) {
      chips.push({
        key: 'services',
        label:
          serviceIds.length === 1
            ? (services.find(item => item.id === serviceIds[0])?.name ??
              AGENDA_COPY.filters.servicesSelected(1))
            : AGENDA_COPY.filters.servicesSelected(serviceIds.length),
        onRemove: () => onServiceIdsChange([])
      })
    }

    if (statuses.length > 0) {
      chips.push({
        key: 'statuses',
        label:
          statuses.length === 1
            ? APPOINTMENT_STATUS_META[statuses[0]].label
            : AGENDA_COPY.filters.statusesSelected(statuses.length),
        onRemove: () => onStatusesChange([])
      })
    }

    return chips
  }, [
    professionalIds,
    serviceIds,
    statuses,
    professionals,
    services,
    onProfessionalIdsChange,
    onServiceIdsChange,
    onStatusesChange
  ])

  const apply = () => {
    onApply(draft)
    setOpen(false)
  }

  const draftCount = countDimensions(draft)
  const statusDraftEmpty = draft.statuses.length === 0

  return (
    <>
      <div className="flex min-w-0 items-center gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Button
          type="button"
          variant="outline"
          onClick={() => handleOpenChange(true)}
          className="shrink-0"
          aria-label={
            activeChips.length > 0
              ? `${AGENDA_COPY.filters.trigger}, ${AGENDA_COPY.filters.activeCount(activeChips.length)}`
              : AGENDA_COPY.filters.trigger
          }
        >
          <SlidersHorizontal className="size-4" />
          {AGENDA_COPY.filters.trigger}
          {activeChips.length > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {activeChips.length}
            </span>
          )}
        </Button>

        {activeChips.map(chip => (
          <button
            key={chip.key}
            type="button"
            onClick={chip.onRemove}
            aria-label={AGENDA_COPY.filters.remove(chip.label)}
            className="group flex max-w-52 shrink-0 items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/35 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="truncate">{chip.label}</span>
            <X
              aria-hidden
              className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground"
            />
          </button>
        ))}
      </div>

      <Sheet open={open} onOpenChange={handleOpenChange}>
        <SheetContent
          side="right"
          size="2xl"
          className="flex w-full flex-col gap-0 overflow-hidden p-0"
        >
          <SheetHeader className="flex-none space-y-1 border-b border-border px-6 py-5 pr-14 text-left">
            <SheetTitle className="text-lg font-semibold">
              {AGENDA_COPY.filters.title}
            </SheetTitle>
            <SheetDescription>
              {AGENDA_COPY.filters.description}
            </SheetDescription>
          </SheetHeader>

          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-5">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              <FilterOptionsPanel
                title={AGENDA_COPY.filters.professional}
                options={professionalOptions}
                selectedIds={draft.professionalIds}
                onChange={professionalIdsDraft =>
                  setDraft(current => ({
                    ...current,
                    professionalIds: professionalIdsDraft
                  }))
                }
                allLabel={AGENDA_COPY.filters.allProfessionals}
                searchPlaceholder={AGENDA_COPY.filters.searchProfessionals}
                emptyLabel={AGENDA_COPY.filters.noProfessionals}
                showAvatars
              />

              <FilterOptionsPanel
                title={AGENDA_COPY.filters.service}
                options={serviceOptions}
                selectedIds={draft.serviceIds}
                onChange={serviceIdsDraft =>
                  setDraft(current => ({
                    ...current,
                    serviceIds: serviceIdsDraft
                  }))
                }
                allLabel={AGENDA_COPY.filters.allServices}
                searchPlaceholder={AGENDA_COPY.filters.searchServices}
                emptyLabel={AGENDA_COPY.filters.noServices}
              />
            </div>

            <section className="flex flex-col gap-3 border-t border-border pt-6">
              <header className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {AGENDA_COPY.filters.status}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {statusDraftEmpty
                      ? ACTIVE_AGENDA_STATUSES.map(
                          status => APPOINTMENT_STATUS_META[status].label
                        ).join(' · ')
                      : AGENDA_COPY.filters.selectedOf(
                          draft.statuses.length,
                          APPOINTMENT_STATUS_ORDER.length
                        )}
                  </p>
                </div>
                {!statusDraftEmpty && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setDraft(current => ({ ...current, statuses: [] }))
                    }
                  >
                    {AGENDA_COPY.filters.clear}
                  </Button>
                )}
              </header>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDraft(current => ({ ...current, statuses: [] }))
                  }
                  aria-pressed={statusDraftEmpty}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    statusDraftEmpty
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border text-muted-foreground hover:bg-muted/60'
                  )}
                >
                  {AGENDA_COPY.filters.activeStatuses}
                </button>

                {APPOINTMENT_STATUS_ORDER.map(status => {
                  const selected = draft.statuses.includes(status)

                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() =>
                        setDraft(current => ({
                          ...current,
                          statuses: toggleStatus(current.statuses, status)
                        }))
                      }
                      aria-pressed={selected}
                      className={cn(
                        'flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                        selected
                          ? 'border-primary bg-primary/10 text-foreground'
                          : 'border-border text-muted-foreground hover:bg-muted/60'
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          'size-2 rounded-full',
                          APPOINTMENT_STATUS_META[status].accent
                        )}
                      />
                      {APPOINTMENT_STATUS_META[status].label}
                    </button>
                  )
                })}
              </div>
            </section>
          </div>

          <div className="flex flex-none flex-col gap-3 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="order-2 text-center text-sm text-muted-foreground sm:order-1 sm:text-left">
              {draftCount === 0
                ? AGENDA_COPY.filters.noFilters
                : AGENDA_COPY.filters.activeCount(draftCount)}
            </p>

            <div className="order-1 flex flex-col gap-2 sm:order-2 sm:flex-row sm:items-center">
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  className="flex-1 sm:flex-none"
                  disabled={draftCount === 0}
                  onClick={() =>
                    setDraft({
                      professionalIds: [],
                      serviceIds: [],
                      statuses: []
                    })
                  }
                >
                  {AGENDA_COPY.filters.clearAll}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 sm:flex-none"
                  onClick={() => setOpen(false)}
                >
                  {AGENDA_COPY.filters.cancel}
                </Button>
              </div>
              <Button type="button" className="w-full sm:w-auto" onClick={apply}>
                {AGENDA_COPY.filters.apply}
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
