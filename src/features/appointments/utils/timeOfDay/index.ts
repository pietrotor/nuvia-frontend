const PAD_LENGTH = 2

/** Reads the hour off a wall-clock Date, in the `HH:mm` a time input speaks. */
export const toTimeOfDay = (date: Date): string =>
  `${String(date.getHours()).padStart(PAD_LENGTH, '0')}:${String(
    date.getMinutes()
  ).padStart(PAD_LENGTH, '0')}`

/**
 * Puts an `HH:mm` back on a day, keeping it a wall-clock Date: the conversion to an
 * instant is a separate step, and the only one that needs to know the timezone.
 */
export const atTimeOfDay = (date: Date, timeOfDay: string): Date => {
  const [hours, minutes] = timeOfDay.split(':').map(Number)
  const result = new Date(date)
  result.setHours(hours, minutes, 0, 0)

  return result
}
