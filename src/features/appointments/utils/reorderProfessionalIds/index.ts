import { arrayMove } from '@dnd-kit/sortable'

/**
 * Moves `activeId` to the slot of `overId` inside `orderIds`. Ids missing from the
 * stored list are appended first so a drag always has two indexes to work with.
 */
export const reorderProfessionalIds = (
  orderIds: string[],
  activeId: string,
  overId: string
): string[] => {
  if (activeId === overId) return orderIds

  const next = [...orderIds]
  if (!next.includes(activeId)) next.push(activeId)
  if (!next.includes(overId)) next.push(overId)

  const oldIndex = next.indexOf(activeId)
  const newIndex = next.indexOf(overId)
  if (oldIndex < 0 || newIndex < 0) return orderIds

  return arrayMove(next, oldIndex, newIndex)
}

/**
 * Reorders only the ids currently on screen, then stitches that relative order back
 * into the full saved list so hidden professionals keep their place.
 */
export const reorderVisibleProfessionalIds = (
  orderIds: string[],
  visibleIds: string[],
  activeId: string,
  overId: string
): string[] => {
  if (activeId === overId || visibleIds.length <= 1) return orderIds

  const base = [...orderIds]
  for (const id of visibleIds) {
    if (!base.includes(id)) base.push(id)
  }

  const visibleOrdered = base.filter(id => visibleIds.includes(id))
  const nextVisible = reorderProfessionalIds(visibleOrdered, activeId, overId)

  let cursor = 0
  return base.map(id =>
    visibleIds.includes(id) ? (nextVisible[cursor++] ?? id) : id
  )
}
