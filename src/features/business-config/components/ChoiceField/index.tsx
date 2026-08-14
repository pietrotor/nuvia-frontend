import { Label, RadioGroup, RadioGroupItem } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import { SettingsField } from '../SettingsField'

import type { IChoiceFieldProps } from './types'

/**
 * Every option visible at once, each one explained in a line. A dropdown would hide two
 * thirds of the decision behind a tap, and these choices are exactly the ones the owner
 * cannot picture from their name alone.
 */
export const ChoiceField = <TValue extends string>({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  options,
  disabled
}: IChoiceFieldProps<TValue>) => {
  const labelId = `${id}-label`

  return (
    <SettingsField label={label} hint={hint} error={error} labelId={labelId}>
      <RadioGroup
        value={value}
        onValueChange={next => onChange(next as TValue)}
        aria-labelledby={labelId}
        className="gap-1"
      >
        {options.map(option => {
          const optionId = `${id}-${option.value}`
          const isSelected = option.value === value

          return (
            <Label
              key={option.value}
              htmlFor={optionId}
              className={cn(
                'mb-0 flex items-start gap-3 rounded-lg px-3 py-3 transition-colors',
                disabled
                  ? 'cursor-not-allowed opacity-60'
                  : 'cursor-pointer hover:bg-muted/40',
                isSelected && 'bg-primary/5 hover:bg-primary/5'
              )}
            >
              <RadioGroupItem
                id={optionId}
                value={option.value}
                disabled={disabled}
                className="mt-0.5 shrink-0"
              />
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">
                  {option.label}
                </span>
                {option.hint ? (
                  <span className="text-xs font-normal leading-relaxed text-muted-foreground">
                    {option.hint}
                  </span>
                ) : null}
              </span>
            </Label>
          )
        })}
      </RadioGroup>
    </SettingsField>
  )
}
