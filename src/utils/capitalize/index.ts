/**
 * Uppercases the first letter and leaves the rest alone. Spanish writes months and
 * weekdays in lower case, and every date library agrees, but a title or a label at the
 * start of a line still reads as a sentence.
 */
export const capitalize = (text: string): string =>
  text.charAt(0).toUpperCase() + text.slice(1)
