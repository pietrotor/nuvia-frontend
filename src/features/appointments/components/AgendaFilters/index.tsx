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

import { AGENDA_COPY } from '../../constants'
import { FilterOptionsPanel } from './components/FilterOptionsPanel'
import type { IAgendaFilterSelection, IAgendaFiltersProps } from './types'

const countDimensions = (values: IAgendaFilterSelection): number =>
  [values.professionalIds, values.serviceIds].filter(
    dimension => dimension.length > 0
  ).length

/**
 * Who and what, in a wide drawer: professionals and services side by side, each one
 * searchable and scrollable, so a long catalogue reads the same as a short one. Nothing
 * reaches the calendar until "Aplicar", so the grid reloads once.
 *
 * Statuses are not here. They are the legend of the grid as much as a filter, so they live
 * in `AgendaStatusFilter`, in the bar, where the colours can be read without opening
 * anything.
 */
export const AgendaFilters = ({
  professionals,
  services,
  professionalIds,
  serviceIds,
  onProfessionalIdsChange,
  onServiceIdsChange,
  onApply
}: IAgendaFiltersProps) => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<IAgendaFilterSelection>({
    professionalIds,
    serviceIds
  })

  const handleOpenChange = (next: boolean) => {
    if (next) {
      setDraft({ professionalIds, serviceIds })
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

    return chips
  }, [
    professionalIds,
    serviceIds,
    professionals,
    services,
    onProfessionalIdsChange,
    onServiceIdsChange
  ])

  const apply = () => {
    onApply(draft)
    setOpen(false)
  }

  const draftCount = countDimensions(draft)

  return (
    <>
      {/* Trigger and chips are siblings of whatever else is in the bar rather than a strip
        * of their own: the row that holds them wraps, so a narrow screen puts a control on
        * the next line instead of pushing it out of a scroller where nobody finds it. */}
      <Button
        type="button"
        variant="outline"
        onClick={() => handleOpenChange(true)}
        className="h-11 shrink-0 sm:h-10"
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
          className="group flex h-9 max-w-52 shrink-0 items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/35 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="truncate">{chip.label}</span>
          <X
            aria-hidden
            className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground"
          />
        </button>
      ))}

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

          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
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
                    setDraft({ professionalIds: [], serviceIds: [] })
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
