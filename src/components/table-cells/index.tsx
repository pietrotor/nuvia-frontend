import { Badge, Button, Pencil, Trash2 } from 'design-system-eduno'
import type { ReactNode } from 'react'

import { formatMoney } from '@/utils/formatMoney'
import { formatPhoneDisplay } from '@/utils/formatPhoneDisplay'
import { formatWeeklyHours } from '@/utils/formatWeeklyHours'
import { cn } from '@/utils/cn'
import type { IMoney } from '@/types'
import type { TWeeklyHours } from '@/types/schedule.types'
import { WEEKDAYS } from '@/types/schedule.types'

const toInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('')

interface IMoneyCellProps {
  price: IMoney
}

/** Price is the scan target in a catalogue row: weight + tabular figures. */
export const MoneyCell = ({ price }: IMoneyCellProps) => (
  <span className="font-medium tabular-nums text-foreground">
    {formatMoney(price)}
  </span>
)

interface IDurationCellProps {
  minutes: number
}

export const DurationCell = ({ minutes }: IDurationCellProps) => {
  if (minutes < 60) {
    return (
      <span className="tabular-nums text-muted-foreground">{minutes} min</span>
    )
  }

  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60

  return (
    <span className="tabular-nums text-muted-foreground">
      {hours} h{rest > 0 ? ` ${rest} min` : ''}
    </span>
  )
}

interface ICountCellProps {
  count: number
  singular: string
  plural: string
}

export const CountCell = ({ count, singular, plural }: ICountCellProps) => (
  <span className="text-sm text-muted-foreground">
    <span className="font-medium tabular-nums text-foreground">{count}</span>{' '}
    {count === 1 ? singular : plural}
  </span>
)

interface IPrimarySecondaryCellProps {
  primary: ReactNode
  secondary?: ReactNode
  leading?: ReactNode
  className?: string
}

/**
 * Title + muted line. The pattern every catalogue row needs so the eye lands on a
 * name first and picks up phone, schedule or email without another column.
 */
export const PrimarySecondaryCell = ({
  primary,
  secondary,
  leading,
  className
}: IPrimarySecondaryCellProps) => (
  <div className={cn('flex min-w-0 items-center gap-2.5', className)}>
    {leading}
    <div className="min-w-0">
      <div className="truncate font-medium text-foreground">{primary}</div>
      {secondary ? (
        <div className="mt-0.5 truncate text-xs text-muted-foreground">
          {secondary}
        </div>
      ) : null}
    </div>
  </div>
)

interface IInitialsAvatarProps {
  name: string
  className?: string
}

export const InitialsAvatar = ({ name, className }: IInitialsAvatarProps) => (
  <span
    aria-hidden
    className={cn(
      'inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary',
      className
    )}
  >
    {toInitials(name)}
  </span>
)

interface IPhoneCellProps {
  phoneE164: string | null | undefined
  emptyLabel?: string
}

export const PhoneCell = ({
  phoneE164,
  emptyLabel = 'Sin teléfono'
}: IPhoneCellProps) => {
  if (!phoneE164) {
    return <span className="text-sm text-muted-foreground">{emptyLabel}</span>
  }

  return (
    <span className="tabular-nums text-sm text-foreground">
      {formatPhoneDisplay(phoneE164)}
    </span>
  )
}

interface IScheduleCellProps {
  weeklyHours: TWeeklyHours
}

export const ScheduleCell = ({ weeklyHours }: IScheduleCellProps) => {
  const openDays = WEEKDAYS.filter(day => weeklyHours[day] !== null).length
  const summary = formatWeeklyHours(weeklyHours)

  if (openDays === 0) {
    return <span className="text-sm text-muted-foreground">{summary}</span>
  }

  return (
    <div className="min-w-0">
      <p className="truncate text-sm text-foreground">{summary}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {openDays === 1 ? '1 día' : `${openDays} días`}
      </p>
    </div>
  )
}

interface IDepositBadgeProps {
  label: string
  requiresDeposit: boolean
}

export const DepositBadge = ({
  label,
  requiresDeposit
}: IDepositBadgeProps) => (
  <Badge variant={requiresDeposit ? 'warning' : 'secondary'}>{label}</Badge>
)

interface IRowActionsProps {
  editLabel: string
  onEdit: () => void
  deactivateLabel?: string
  onDeactivate?: () => void
  canDeactivate?: boolean
  editDisabled?: boolean
}

/**
 * Icon actions keep the last column quiet: the row is about the person or the
 * service, not about two full-width buttons fighting for space on a phone.
 */
export const RowActions = ({
  editLabel,
  onEdit,
  deactivateLabel,
  onDeactivate,
  canDeactivate = false,
  editDisabled = false
}: IRowActionsProps) => (
  <div className="flex items-center justify-end gap-0.5">
    <Button
      type="button"
      size="sm"
      variant="ghost"
      aria-label={editLabel}
      disabled={editDisabled}
      onClick={onEdit}
    >
      <Pencil className="size-4" />
    </Button>
    {canDeactivate && onDeactivate && deactivateLabel ? (
      <Button
        type="button"
        size="sm"
        variant="ghost"
        aria-label={deactivateLabel}
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={onDeactivate}
      >
        <Trash2 className="size-4" />
      </Button>
    ) : null}
  </div>
)
