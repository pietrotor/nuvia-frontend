import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  MoreHorizontal,
  Pencil,
  Trash2
} from 'design-system-eduno'
import type { ReactNode } from 'react'

import { PhoneDisplay } from '@/components/PhoneDisplay'
import { formatMoneyParts } from '@/utils/formatMoney'
import type { CountryCode } from 'libphonenumber-js'
import { formatWeeklyHours } from '@/utils/formatWeeklyHours'
import { cn } from '@/utils/cn'
import type { IMoney } from '@/types'
import type { TWeeklyHours } from '@/types/schedule.types'

const toInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('')

/**
 * Every cell here fits on one line. A stacked title + subtitle costs ~18px of row height
 * on every row of the table, and it hides the attribute under the name instead of putting
 * it where it can be compared down a column.
 */

interface IMoneyCellProps {
  price: IMoney
}

/** The amount leads and the currency recedes: both at the same weight cancel out. */
export const MoneyCell = ({ price }: IMoneyCellProps) => {
  const { symbol, value } = formatMoneyParts(price)

  return (
    <>
      <span className="text-xs text-muted-foreground">{symbol} </span>
      <span className="font-medium tabular-nums text-foreground">{value}</span>
    </>
  )
}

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
}

/** Bare figure: the column header already says what is being counted. */
export const CountCell = ({ count }: ICountCellProps) => (
  <span className="tabular-nums text-muted-foreground">{count}</span>
)

interface IIdentityCellProps {
  primary: ReactNode
  leading?: ReactNode
  className?: string
}

/** The row's name, and an avatar when the row is a person. Nothing stacked under it. */
export const IdentityCell = ({
  primary,
  leading,
  className
}: IIdentityCellProps) => (
  <div className={cn('flex min-w-0 items-center gap-2.5', className)}>
    {leading}
    <div className="truncate font-medium text-foreground">{primary}</div>
  </div>
)

interface IMutedTextCellProps {
  children: ReactNode
  emptyLabel?: string
}

/** Secondary text that earned its own column: notes, an address, an email. */
export const MutedTextCell = ({
  children,
  emptyLabel = '—'
}: IMutedTextCellProps) =>
  children ? (
    <span className="block truncate text-muted-foreground">{children}</span>
  ) : (
    <span className="text-muted-foreground/50">{emptyLabel}</span>
  )

interface IInitialsAvatarProps {
  name: string | null | undefined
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
    {toInitials(name?.trim() || '?')}
  </span>
)

interface IPhoneCellProps {
  phoneE164: string | null | undefined
  businessCountry?: CountryCode
  emptyLabel?: string
}

export const PhoneCell = ({
  phoneE164,
  businessCountry,
  emptyLabel = 'Sin teléfono'
}: IPhoneCellProps) => {
  if (!phoneE164) {
    return <span className="text-muted-foreground/50">{emptyLabel}</span>
  }

  return (
    <PhoneDisplay
      phoneE164={phoneE164}
      businessCountry={businessCountry}
      className="tabular-nums text-foreground"
    />
  )
}

interface IScheduleCellProps {
  weeklyHours: TWeeklyHours
}

/** The summary already names the days it covers; counting them again added a second line. */
export const ScheduleCell = ({ weeklyHours }: IScheduleCellProps) => (
  <span className="block truncate text-foreground">
    {formatWeeklyHours(weeklyHours)}
  </span>
)

interface IDepositCellProps {
  label: string
  requiresDeposit: boolean
}

/**
 * A solid amber chip on every row that asks for a deposit turns the exception into the
 * background. The figure is the fact; no deposit reads as absence.
 */
export const DepositCell = ({ label, requiresDeposit }: IDepositCellProps) =>
  requiresDeposit ? (
    <span className="tabular-nums text-foreground">{label}</span>
  ) : (
    <span className="text-muted-foreground/50">—</span>
  )

interface IStatusCellProps {
  isActive: boolean
  activeLabel?: string
  inactiveLabel?: string
}

/**
 * In a column, `StatusBadge` repeats a solid green chip once per row until it means
 * nothing. Here the normal case is a quiet dot with its label — never colour alone — and
 * the badge is kept for the exception, which is what the eye should catch.
 */
export const StatusCell = ({
  isActive,
  activeLabel = 'Activo',
  inactiveLabel = 'Inactivo'
}: IStatusCellProps) =>
  isActive ? (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      <span aria-hidden className="size-1.5 rounded-full bg-success" />
      {activeLabel}
    </span>
  ) : (
    <Badge variant="outline" className="font-medium">
      {inactiveLabel}
    </Badge>
  )

interface IRowActionsProps {
  menuLabel: string
  editLabel: string
  onEdit: () => void
  deactivateLabel?: string
  onDeactivate?: () => void
  canDeactivate?: boolean
  editDisabled?: boolean
}

/**
 * One trigger, not two icons. A pencil plus a red trash on every row spends the alert
 * colour dozens of times for an action that is taken once in a while, and the destructive
 * one sits a stray click away from the harmless one.
 */
export const RowActions = ({
  menuLabel,
  editLabel,
  onEdit,
  deactivateLabel,
  onDeactivate,
  canDeactivate = false,
  editDisabled = false
}: IRowActionsProps) => (
  <div className="flex items-center justify-end">
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-label={menuLabel}
          className="size-8 rounded-md text-muted-foreground"
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem disabled={editDisabled} onSelect={onEdit}>
          <Pencil className="size-4" />
          {editLabel}
        </DropdownMenuItem>
        {canDeactivate && onDeactivate && deactivateLabel ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive"
              onSelect={onDeactivate}
            >
              <Trash2 className="size-4" />
              {deactivateLabel}
            </DropdownMenuItem>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
)
