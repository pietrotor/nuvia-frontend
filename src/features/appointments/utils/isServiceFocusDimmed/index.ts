interface IIsServiceFocusDimmedInput {
  serviceId: string
  /** Empty means no focus: nothing is dimmed for service. */
  focusServiceIds: string[]
}

/**
 * Whether an appointment sits outside the agenda service focus. Occupancy stays visible;
 * only the emphasis changes so free slots are not mistaken for holes left by hidden cards.
 */
export const isServiceFocusDimmed = ({
  serviceId,
  focusServiceIds
}: IIsServiceFocusDimmedInput): boolean => {
  if (focusServiceIds.length === 0) return false

  return !focusServiceIds.includes(serviceId)
}
