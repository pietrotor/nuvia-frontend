import { Building2 } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import type { IBranchIconProps } from './types'

/**
 * The one icon that means "sucursal" across the panel: the same glyph the sidebar uses
 * for Sucursales, so the branch selector, the row tags and the menu all read as one
 * concept. It is decorative — the branch name always travels next to it.
 */
export const BranchIcon = ({ className }: IBranchIconProps) => (
  <Building2
    aria-hidden
    className={cn('size-4 shrink-0 text-muted-foreground', className)}
  />
)
