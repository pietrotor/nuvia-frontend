import type { IFaqEntry } from '../../types'

export const faqToEntries = (faq: Record<string, string>): IFaqEntry[] =>
  Object.entries(faq).map(([question, answer]) => ({ question, answer }))

export const entriesToFaq = (entries: IFaqEntry[]): Record<string, string> =>
  entries.reduce<Record<string, string>>((acc, { question, answer }) => {
    const trimmedQuestion = question.trim()
    const trimmedAnswer = answer.trim()

    if (trimmedQuestion && trimmedAnswer) {
      acc[trimmedQuestion] = trimmedAnswer
    }

    return acc
  }, {})
