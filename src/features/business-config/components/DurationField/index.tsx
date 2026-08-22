import { Input, ToggleGroup, ToggleGroupItem } from 'design-system-eduno'
import { useState } from 'react'

import { BUSINESS_CONFIG_COPY } from '../../constants'
import { SettingsField } from '../SettingsField'

import type { IDurationFieldProps } from './types'

const CUSTOM_VALUE = 'custom'

const CHIP_CLASSES =
  'h-10 rounded-full border border-border bg-background px-4 text-sm font-normal text-foreground hover:bg-muted/40 hover:text-foreground data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary data-[state=on]:hover:text-primary-foreground'

/**
 * A number of hours or minutes asked in the words the owner already uses. "Otro" keeps the
 * raw field one tap away so a value set before — or one the presets never anticipated —
 * is never silently rounded to the nearest chip.
 */
export const DurationField = ({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  options,
  unitLabel,
  min,
  max,
  disabled
}: IDurationFieldProps) => {
  const labelId = `${id}-label`
  const matchesPreset = options.some(option => option.value === value)
  const [prefersCustom, setPrefersCustom] = useState(!matchesPreset)
  const isCustom = prefersCustom || !matchesPreset

  const handleSelect = (next: string) => {
    // Radix clears the value when the selected chip is pressed again; a duration always
    // has to hold one.
    if (!next) return

    if (next === CUSTOM_VALUE) {
      setPrefersCustom(true)
      return
    }

    setPrefersCustom(false)
    onChange(Number(next))
  }

  return (
    <SettingsField label={label} hint={hint} labelId={labelId}>
      <div className="flex flex-col gap-3">
        <ToggleGroup
          type="single"
          value={isCustom ? CUSTOM_VALUE : String(value)}
          onValueChange={handleSelect}
          disabled={disabled}
          aria-labelledby={labelId}
          className="flex flex-wrap justify-start gap-2"
        >
          {options.map(option => (
            <ToggleGroupItem
              key={option.value}
              value={String(option.value)}
              className={CHIP_CLASSES}
            >
              {option.label}
            </ToggleGroupItem>
          ))}
          <ToggleGroupItem value={CUSTOM_VALUE} className={CHIP_CLASSES}>
            {BUSINESS_CONFIG_COPY.duration.other}
          </ToggleGroupItem>
        </ToggleGroup>

        {isCustom ? (
          <div className="flex items-center gap-2">
            <Input
              id={id}
              type="number"
              inputMode="numeric"
              min={min}
              max={max}
              value={value}
              onChange={event => onChange(Number(event.target.value))}
              disabled={disabled}
              aria-label={label}
              className="w-28 tabular-nums"
              error={error}
              hasError={Boolean(error)}
            />
            <span className="text-sm text-muted-foreground">{unitLabel}</span>
          </div>
        ) : null}
      </div>
    </SettingsField>
  )
}
