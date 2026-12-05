import {
  AVATAR_TINTS,
  NEUTRAL_AVATAR_TINT,
  type IAvatarTint
} from './constants'

export type { IAvatarTint }
export { AVATAR_TINTS, NEUTRAL_AVATAR_TINT }

/**
 * The tint a person always gets. Deterministic on the name, so the same face keeps the same
 * colour on the card, the ficha and every agenda column — recognition depends on it not
 * drifting between renders. A plain sum of code points is enough spread for a team of six.
 *
 * @param muted Someone taken off the book: no identity colour, plain neutral.
 */
export const getAvatarTint = (name: string, muted = false): IAvatarTint => {
  if (muted) return NEUTRAL_AVATAR_TINT

  let hash = 0
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash + name.charCodeAt(index)) % AVATAR_TINTS.length
  }

  return AVATAR_TINTS[hash]
}
