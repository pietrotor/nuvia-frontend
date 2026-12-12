import {
  AVATAR_TINT,
  NEUTRAL_AVATAR_TINT,
  type IAvatarTint
} from './constants'

export type { IAvatarTint }
export { AVATAR_TINT, NEUTRAL_AVATAR_TINT }

/** @param muted Someone taken off the book. */
export const getAvatarTint = (muted = false): IAvatarTint =>
  muted ? NEUTRAL_AVATAR_TINT : AVATAR_TINT
