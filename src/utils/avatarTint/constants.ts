export interface IAvatarTint {
  /** Fill + ink of the initials, and the frame around the circle. */
  fallbackBg: string
  fallbackText: string
  ring: string
}

/**
 * Everybody without a photo gets the same circle, the way Teams draws them: the
 * initials already say who it is, and a different colour per person turns a team into
 * confetti.
 */
export const AVATAR_TINT: IAvatarTint = {
  fallbackBg: 'bg-avatar',
  fallbackText: 'text-avatar-foreground',
  ring: 'ring-transparent'
}

/** Someone off the book: plain grey, one step quieter than everybody else. */
export const NEUTRAL_AVATAR_TINT: IAvatarTint = {
  fallbackBg: 'bg-muted',
  fallbackText: 'text-muted-foreground',
  ring: 'ring-transparent'
}
