export interface IAgendaDayStripProps {
  /** The day the grid is showing; its week is the one drawn. */
  date: Date
  /** Today at the salon, not on the device. */
  today: Date
  onSelect: (next: Date) => void
  className?: string
}
