import { Avatar, AvatarFallback } from 'design-system-eduno'
import { useState } from 'react'

import { useAuthenticatedImage } from '@/hooks/useAuthenticatedImage'
import { cn } from '@/utils/cn'

import { getAvatarTint } from './utils/getAvatarTint'

const toInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('')

interface IProfessionalAvatarProps {
  name: string
  avatarUrl?: string | null
  /** Someone off the book: the identity tint drops to plain neutral. */
  isMuted?: boolean
  // Carries the size (`size-*`): `cn` does not resolve conflicts, so a default here would win.
  className: string
  fallbackClassName?: string
}

export const ProfessionalAvatar = ({
  name,
  avatarUrl,
  isMuted = false,
  className,
  fallbackClassName
}: IProfessionalAvatarProps) => {
  const imageSrc = useAuthenticatedImage(avatarUrl)
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null)
  const tint = getAvatarTint(name, isMuted)

  return (
    <Avatar className={cn('ring-1 ring-inset', tint.ring, className)}>
      {/* The initials sit underneath the photo instead of taking turns with it. The
          `AvatarImage` of the library only appears once the picture has loaded, which
          leaves the circle empty for a frame every time one of these mounts — and on the
          agenda they mount by the dozen. */}
      <AvatarFallback
        className={cn(
          'text-xs font-semibold',
          tint.fallbackBg,
          tint.fallbackText,
          fallbackClassName
        )}
      >
        {toInitials(name)}
      </AvatarFallback>

      {imageSrc && imageSrc !== brokenSrc ? (
        <img
          src={imageSrc}
          alt=""
          className="absolute inset-0 size-full object-cover"
          onError={() => setBrokenSrc(imageSrc)}
        />
      ) : null}
    </Avatar>
  )
}
