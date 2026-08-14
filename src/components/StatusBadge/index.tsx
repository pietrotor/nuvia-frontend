import { Badge } from 'design-system-eduno'

interface IStatusBadgeProps {
  isActive: boolean
  activeLabel?: string
  inactiveLabel?: string
}

/**
 * One badge for every active / inactive cell in the panel. Colour alone is never enough:
 * the label stays readable when the chip is printed in greyscale or the user is colourblind.
 */
export const StatusBadge = ({
  isActive,
  activeLabel = 'Activo',
  inactiveLabel = 'Inactivo'
}: IStatusBadgeProps) => {
  return (
    <Badge variant={isActive ? 'success' : 'secondary'}>
      {isActive ? activeLabel : inactiveLabel}
    </Badge>
  )
}
