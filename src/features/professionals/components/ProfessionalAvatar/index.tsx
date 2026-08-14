import { Avatar, AvatarFallback } from 'design-system-eduno'
import { useState } from 'react'

import { useAuthenticatedImage } from '@/hooks/useAuthenticatedImage'
import { cn } from '@/utils/cn'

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
  className?: string
  fallbackClassName?: string
}

export const ProfessionalAvatar = ({
  name,
  avatarUrl,
  className,
  fallbackClassName
}: IProfessionalAvatarProps) => {
  const imageSrc = useAuthenticatedImage(avatarUrl)
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null)

  return (
    <Avatar className={cn('size-8', className)}>
      {/* The initials sit underneath the photo instead of taking turns with it. The
          `AvatarImage` of the library only appears once the picture has loaded, which
          leaves the circle empty for a frame every time one of these mounts — and on the
          agenda they mount by the dozen. */}
      <AvatarFallback
        className={cn(
          'bg-primary/10 text-xs font-semibold text-primary',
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
