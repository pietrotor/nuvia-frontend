/** Grid step of the panel agenda: duration overrides land on the same rhythm. */
export const APPOINTMENT_DURATION_STEP_MINUTES = 15

/** Longest appointment the panel may book without inventing a new catalogue entry. */
export const APPOINTMENT_DURATION_MAX_MINUTES = 8 * 60

/**
 * Snaps a raw minute count onto the panel grid, within the allowed range. Used when a
 * calendar selection seeds the form: a 20-minute drag becomes 15, not an invalid override.
 */
export const snapDurationMinutes = (minutes: number): number => {
  const snapped =
    Math.round(minutes / APPOINTMENT_DURATION_STEP_MINUTES) *
    APPOINTMENT_DURATION_STEP_MINUTES

  return Math.min(
    APPOINTMENT_DURATION_MAX_MINUTES,
    Math.max(APPOINTMENT_DURATION_STEP_MINUTES, snapped)
  )
}

/** Steps of the grid offered on each side of the catalog length. */
const DURATION_OPTIONS_PER_SIDE = 2

/**
 * The lengths worth one tap, around the one the service normally takes. The catalog value
 * is always among them — a service may last 20 minutes, which is off the grid and still
 * has to be reachable — and so is whatever the booking lasts right now, so a span that
 * came from dragging the edge of the card is shown as chosen instead of disappearing.
 */
export const durationOptions = ({
  catalogMinutes,
  currentMinutes
}: {
  catalogMinutes?: number | null
  currentMinutes: number
}): number[] => {
  const anchor = catalogMinutes ?? currentMinutes

  const aroundAnchor = Array.from(
    { length: DURATION_OPTIONS_PER_SIDE * 2 + 1 },
    (_, index) =>
      snapDurationMinutes(
        anchor +
          (index - DURATION_OPTIONS_PER_SIDE) * APPOINTMENT_DURATION_STEP_MINUTES
      )
  )

  return [...new Set([anchor, ...aroundAnchor, currentMinutes])]
    .filter(
      minutes =>
        minutes >= APPOINTMENT_DURATION_STEP_MINUTES &&
        minutes <= APPOINTMENT_DURATION_MAX_MINUTES
    )
    .sort((left, right) => left - right)
}

export const minutesBetweenDates = (startsAt: Date, endsAt: Date): number =>
  Math.round((endsAt.getTime() - startsAt.getTime()) / 60_000)

/**
 * The span a drop on the grid will save. Dragging a card keeps its length untouched, and a
 * service may legitimately last 20 minutes: snapping that to the grid on every move would
 * quietly shorten the appointment. Only a stretch lands on the grid.
 */
export const droppedDurationMinutes = ({
  draggedMinutes,
  currentMinutes
}: {
  draggedMinutes: number
  currentMinutes: number
}): number =>
  draggedMinutes === currentMinutes
    ? currentMinutes
    : snapDurationMinutes(draggedMinutes)

export const minutesBetweenIso = (startsAt: string, endsAt: string): number =>
  Math.round((Date.parse(endsAt) - Date.parse(startsAt)) / 60_000)
