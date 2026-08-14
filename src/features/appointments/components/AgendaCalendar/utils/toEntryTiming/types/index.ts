export interface IAgendaEntryTiming {
  // Wall clock in the business timezone, like everything else the grid draws.
  startLabel: string
  endLabel: string
  durationMinutes: number
  dayLabel: string
}
