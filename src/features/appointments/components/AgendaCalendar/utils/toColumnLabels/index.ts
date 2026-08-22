const normalize = (value: string): string =>
  value
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const countBy = (values: string[]): Map<string, number> =>
  values.reduce<Map<string, number>>((counts, value) => {
    const key = normalize(value)

    return counts.set(key, (counts.get(key) ?? 0) + 1)
  }, new Map())

/**
 * What each day-view column calls its professional. A column is barely wider than an
 * avatar, so a full name arrives cut in the middle of a surname and every column ends up
 * looking alike. The first name fits and is what the salon says out loud; the surname only
 * comes back — as an initial, then whole — for the people it actually tells apart.
 *
 * Takes the whole team at once because ambiguity is a property of the group, not of a name.
 */
export const toColumnLabels = (names: string[]): string[] => {
  const parts = names.map(name => name.trim().split(/\s+/).filter(Boolean))
  const firstNames = parts.map(part => part[0] ?? '')
  const withInitial = parts.map((part, index) => {
    const initial = part[1]?.[0]

    return initial
      ? `${firstNames[index]} ${initial.toLocaleUpperCase('es')}.`
      : firstNames[index]
  })

  const firstNameCounts = countBy(firstNames)
  const withInitialCounts = countBy(withInitial)

  return names.map((name, index) => {
    const firstName = firstNames[index]
    if (!firstName) return name.trim()

    if ((firstNameCounts.get(normalize(firstName)) ?? 0) <= 1) return firstName

    if ((withInitialCounts.get(normalize(withInitial[index])) ?? 0) <= 1) {
      return withInitial[index]
    }

    return name.trim()
  })
}
