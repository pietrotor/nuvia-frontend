/**
 * Stable sort by a saved id list. Unknown ids keep their relative order at the end.
 */
export const sortProfessionalsByOrder = <T extends { id: string }>(
  professionals: T[],
  orderIds: string[]
): T[] => {
  if (professionals.length <= 1 || orderIds.length === 0) {
    return professionals
  }

  const rank = new Map(orderIds.map((id, index) => [id, index]))

  return [...professionals].sort((left, right) => {
    const leftRank = rank.get(left.id)
    const rightRank = rank.get(right.id)

    if (leftRank === undefined && rightRank === undefined) return 0
    if (leftRank === undefined) return 1
    if (rightRank === undefined) return -1
    return leftRank - rightRank
  })
}
