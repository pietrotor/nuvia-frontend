import type { IWeekStripDayDetail } from '../../types'

/** What the day says out loud, so the hours never live only behind a hover. */
export const toDayReading = (
  dayLabel: string,
  details: IWeekStripDayDetail[],
  closedLabel: string
): string => {
  const readings = details.map(detail => {
    const hours = detail.hours
      ? `${detail.hours.start} a ${detail.hours.end}`
      : closedLabel

    return detail.label && details.length > 1
      ? `${detail.label}, ${hours}`
      : hours
  })

  return `${dayLabel}: ${readings.join('; ')}`
}
