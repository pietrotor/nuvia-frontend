import { Button, Checkbox, Input, Search } from 'design-system-eduno'
import { useMemo, useState } from 'react'

import { ProfessionalAvatar } from '@/features/professionals/components/ProfessionalAvatar'
import { cn } from '@/utils/cn'

import { AGENDA_COPY } from '../../../../constants'
import type { IFilterOptionsPanelProps } from './types'

/** Above this many options the list gets a search box instead of only scrolling. */
const SEARCH_FROM_OPTIONS = 8

// Accent-insensitive so "depilacion" finds "Depilación".
const normalize = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

/**
 * One filter dimension: searchable, scrollable and countable, so it behaves the same with
 * three services or with sixty.
 */
export const FilterOptionsPanel = ({
  title,
  options,
  selectedIds,
  onChange,
  allLabel,
  searchPlaceholder,
  emptyLabel,
  showAvatars = false
}: IFilterOptionsPanelProps) => {
  const [query, setQuery] = useState('')

  const hasSearch = options.length > SEARCH_FROM_OPTIONS

  const visibleOptions = useMemo(() => {
    const term = normalize(query.trim())
    if (!term) return options

    return options.filter(option => normalize(option.label).includes(term))
  }, [options, query])

  const selected = new Set(selectedIds)
  const visibleUnselected = visibleOptions.filter(
    option => !selected.has(option.id)
  )

  const toggle = (id: string) =>
    onChange(
      selected.has(id)
        ? selectedIds.filter(item => item !== id)
        : [...selectedIds, id]
    )

  const selectVisible = () =>
    onChange([...selectedIds, ...visibleUnselected.map(option => option.id)])

  return (
    <section className="flex min-w-0 flex-col gap-3">
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="truncate text-xs text-muted-foreground">
            {selectedIds.length === 0
              ? allLabel
              : AGENDA_COPY.filters.selectedOf(
                  selectedIds.length,
                  options.length
                )}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {visibleUnselected.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={selectVisible}
            >
              {query.trim()
                ? AGENDA_COPY.filters.selectFiltered
                : AGENDA_COPY.filters.selectAll}
            </Button>
          )}
          {selectedIds.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange([])}
            >
              {AGENDA_COPY.filters.clear}
            </Button>
          )}
        </div>
      </header>

      {hasSearch && (
        <Input
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder={searchPlaceholder}
          startIcon={Search}
          aria-label={searchPlaceholder}
        />
      )}

      <div className="-mx-2 max-h-64 min-h-0 flex-1 overflow-y-auto px-2 lg:max-h-80">
        {visibleOptions.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-muted-foreground">
            {emptyLabel}
          </p>
        ) : (
          <ul className="flex flex-col gap-0.5">
            {visibleOptions.map(option => {
              const isSelected = selected.has(option.id)

              return (
                <li key={option.id}>
                  <button
                    type="button"
                    onClick={() => toggle(option.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      isSelected ? 'bg-primary/5' : 'hover:bg-muted/60'
                    )}
                  >
                    <Checkbox
                      checked={isSelected}
                      aria-hidden
                      tabIndex={-1}
                      className="pointer-events-none shrink-0"
                    />
                    {showAvatars && (
                      <ProfessionalAvatar
                        name={option.label}
                        avatarUrl={option.avatarUrl}
                        className="size-8 shrink-0"
                      />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {option.label}
                      </span>
                      {option.hint && (
                        <span className="block truncate text-xs text-muted-foreground">
                          {option.hint}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
