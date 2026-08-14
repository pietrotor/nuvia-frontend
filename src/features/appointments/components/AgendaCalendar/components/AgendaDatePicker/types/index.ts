export interface IAgendaDatePickerProps {
  /** The day the agenda is showing. */
  date: Date
  /** Today at the salon, so the marked day is not the one on the device clock. */
  today: Date
  /** What the trigger reads on a wide screen and on a phone. */
  label: string
  compactLabel: string
  onSelect: (date: Date) => void
}
