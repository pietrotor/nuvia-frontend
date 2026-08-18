/**
 * The door is the one surface allowed real lift (see DESIGN.md, "The door"). A shadow is
 * always a dark transparency rather than a token colour, so these rgba values are the
 * shadow itself, not app colour escaping the palette: a 1px ring plus two soft depths,
 * which is what stops the poster from reading as flat paper.
 */
export const CARD_ELEVATION =
  'shadow-[0_0_0_1px_rgba(10,10,10,0.03),0_2px_4px_-2px_rgba(10,10,10,0.08),0_12px_28px_-8px_rgba(10,10,10,0.14)]'

export const BUBBLE_ELEVATION =
  'shadow-[0_1px_2px_-1px_rgba(10,10,10,0.06),0_6px_16px_-6px_rgba(10,10,10,0.12)]'

/** Entering motion never uses ease-in: the first frame is the one being watched. */
export const ENTER_EASE = [0.23, 1, 0.32, 1] as const
