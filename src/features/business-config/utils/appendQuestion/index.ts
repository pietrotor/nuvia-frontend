/** A suggested question goes on its own line so the owner answers right below it. */
export const appendQuestion = (current: string, question: string): string => {
  const base = current.trimEnd()
  return base ? `${base}\n\n${question}\n` : `${question}\n`
}
