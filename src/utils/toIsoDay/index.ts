/**
 * Formats the day of a wall-clock Date as `yyyy-MM-dd`, the shape the API expects for
 * the `from` / `to` range. Uses the local components on purpose: the calendar already
 * works in the wall clock of the business.
 */
export const toIsoDay = (date: Date): string => {
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')

  return `${date.getFullYear()}-${month}-${day}`
}
