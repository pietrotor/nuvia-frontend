export interface IDurationOption {
  value: number
  label: string
}

export interface IDurationFieldProps {
  id: string
  label: string
  hint?: string
  error?: string
  value: number
  onChange: (value: number) => void
  options: IDurationOption[]
  /** Unit shown next to the free number, e.g. "horas". */
  unitLabel: string
  min: number
  max: number
  disabled?: boolean
}
