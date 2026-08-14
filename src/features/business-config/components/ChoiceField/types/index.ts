export interface IChoiceOption<TValue extends string> {
  value: TValue
  label: string
  hint?: string
}

export interface IChoiceFieldProps<TValue extends string> {
  id: string
  label: string
  hint?: string
  error?: string
  value: TValue
  onChange: (value: TValue) => void
  options: IChoiceOption<TValue>[]
  disabled?: boolean
}
