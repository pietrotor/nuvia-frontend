export interface IAvatarTint {
  /** Fill + ink of the initials, and the frame around the circle. */
  fallbackBg: string
  fallbackText: string
  ring: string
  /**
   * Soft glow placed behind the portrait on a card. It is radial on purpose: a rectangular
   * wash ends in a visible edge that cuts the surface in two, while a halo lights the top
   * of the card and disappears.
   */
  halo: string
}

/**
 * Identity, not status. A person on a people-page is recognised by a colour the way they
 * are in Linear, Notion or Slack — "Ana is the rose one" — which is the one place the panel
 * spends a hue that is not `primary` or a semantic state. The tints are soft on purpose
 * (95%+ lightness fills, one step of saturation): warmth, not candy, so a grid of six reads
 * calm. Every entry is a set of *static* classes so Tailwind can see them.
 *
 * The palette is a salon shelf — rose, peach, sage, lilac, sky, clay — not a random wheel.
 */
export const AVATAR_TINTS: IAvatarTint[] = [
  {
    fallbackBg: 'bg-[hsl(346,72%,95%)]',
    fallbackText: 'text-[hsl(346,54%,40%)]',
    ring: 'ring-[hsl(346,66%,88%)]',
    halo: 'bg-[radial-gradient(12rem_10rem_at_50%_3.5rem,hsl(346,72%,93%),transparent_70%)]'
  },
  {
    fallbackBg: 'bg-[hsl(34,88%,92%)]',
    fallbackText: 'text-[hsl(27,66%,37%)]',
    ring: 'ring-[hsl(34,80%,85%)]',
    halo: 'bg-[radial-gradient(12rem_10rem_at_50%_3.5rem,hsl(34,88%,91%),transparent_70%)]'
  },
  {
    fallbackBg: 'bg-[hsl(158,50%,91%)]',
    fallbackText: 'text-[hsl(163,54%,27%)]',
    ring: 'ring-[hsl(158,46%,83%)]',
    halo: 'bg-[radial-gradient(12rem_10rem_at_50%_3.5rem,hsl(158,50%,91%),transparent_70%)]'
  },
  {
    fallbackBg: 'bg-[hsl(262,64%,95%)]',
    fallbackText: 'text-[hsl(262,44%,47%)]',
    ring: 'ring-[hsl(262,56%,88%)]',
    halo: 'bg-[radial-gradient(12rem_10rem_at_50%_3.5rem,hsl(262,64%,94%),transparent_70%)]'
  },
  {
    fallbackBg: 'bg-[hsl(204,82%,93%)]',
    fallbackText: 'text-[hsl(205,58%,35%)]',
    ring: 'ring-[hsl(204,72%,85%)]',
    halo: 'bg-[radial-gradient(12rem_10rem_at_50%_3.5rem,hsl(204,82%,92%),transparent_70%)]'
  },
  {
    fallbackBg: 'bg-[hsl(16,62%,92%)]',
    fallbackText: 'text-[hsl(13,50%,39%)]',
    ring: 'ring-[hsl(16,56%,84%)]',
    halo: 'bg-[radial-gradient(12rem_10rem_at_50%_3.5rem,hsl(16,62%,91%),transparent_70%)]'
  }
]

/** Someone off the book has no identity to celebrate: the tint drops to plain neutral. */
export const NEUTRAL_AVATAR_TINT: IAvatarTint = {
  fallbackBg: 'bg-muted',
  fallbackText: 'text-muted-foreground',
  ring: 'ring-border',
  halo: 'bg-[radial-gradient(12rem_10rem_at_50%_3.5rem,hsl(0,0%,93%),transparent_70%)]'
}
