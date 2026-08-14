/** Turns the `HH:mm` of the weekly hours into minutes from midnight. */
export const toMinutesOfDay = (time: string): number => {
  const [hour, minute] = time.split(':')

  return Number(hour) * 60 + Number(minute ?? 0)
}
