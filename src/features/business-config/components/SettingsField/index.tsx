import { Label } from 'design-system-eduno'

import type { ISettingsFieldProps } from './types'

/**
 * Question, explanation, control, error — in that order, always. The owner reads the
 * question in her own words before she meets the control, so no field depends on her
 * guessing what a setting does.
 */
export const SettingsField = ({
  label,
  hint,
  error,
  htmlFor,
  labelId,
  children
}: ISettingsFieldProps) => (
  <div className="flex flex-col gap-2">
    <div className="flex flex-col gap-1">
      {htmlFor ? (
        <Label htmlFor={htmlFor} className="mb-0 text-sm text-foreground">
          {label}
        </Label>
      ) : (
        <p id={labelId} className="text-sm font-medium text-foreground">
          {label}
        </p>
      )}
      {hint ? (
        <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p>
      ) : null}
    </div>

    {children}

    {error ? <p className="text-sm text-destructive">{error}</p> : null}
  </div>
)
