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
import { Link } from 'react-router-dom'

import { PhoneDisplay } from '@/components/PhoneDisplay'
import { getAvatarTint } from '@/utils/avatarTint'
import { formatMoneyParts } from '@/utils/formatMoney'
import type { CountryCode } from 'libphonenumber-js'
import { formatWeeklyHours } from '@/utils/formatWeeklyHours'
import { cn } from '@/utils/cn'
import type { IMoney } from '@/types'
import type { TWeeklyHours } from '@/types/schedule.types'

const IDENTITY_OPEN_CLASS =
  'min-w-0 truncate rounded-sm text-left font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'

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
  /** Detail route: a real link so Cmd/Ctrl-click and middle-click still work. */
  href?: string
  /** Drawer open: same look as the link, for records without a detail page. */
  onOpen?: () => void
}

/** The row's name, and an avatar when the row is a person. Nothing stacked under it. */
export const IdentityCell = ({
  primary,
  leading,
  className,
  href,
  onOpen
}: IIdentityCellProps) => {
  const label =
    href != null ? (
      <Link to={href} className={IDENTITY_OPEN_CLASS}>
        {primary}
      </Link>
    ) : onOpen != null ? (
      <button type="button" onClick={onOpen} className={IDENTITY_OPEN_CLASS}>
        {primary}
      </button>
    ) : (
      <div className="truncate font-medium text-foreground">{primary}</div>
    )

  return (
    <div className={cn('flex min-w-0 items-center gap-2.5', className)}>
      {leading}
      {label}
    </div>
  )
}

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
  /** `lg` is the identity of a ficha header; rows and pickers keep the default. */
  size?: 'sm' | 'lg'
  /**
   * Soft radial wash behind the circle. Only meaningful at `lg` on a ficha header —
   * rows have no room for it.
   */
  withHalo?: boolean
  className?: string
}

export const InitialsAvatar = ({
  name,
  size = 'sm',
  withHalo = false,
  className
}: IInitialsAvatarProps) => {
  const tint = getAvatarTint(name?.trim() || '?')
  const avatar = (
    <span
      aria-hidden
      className={cn(
        'relative z-[1] inline-flex shrink-0 items-center justify-center rounded-full font-semibold ring-1 ring-inset',
        tint.fallbackBg,
        tint.fallbackText,
        tint.ring,
        size === 'lg' ? 'size-14 text-lg' : 'size-8 text-xs',
        className
      )}
    >
      {toInitials(name?.trim() || '?')}
    </span>
  )

  if (!withHalo || size !== 'lg') return avatar

  return (
    <span className="relative inline-flex shrink-0">
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-xl',
          tint.fallbackBg
        )}
      />
      {avatar}
    </span>
  )
}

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
  editLabel?: string
  onEdit?: () => void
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
}: IRowActionsProps) => {
  const showEdit = Boolean(onEdit && editLabel)
  const showDeactivate = Boolean(
    canDeactivate && onDeactivate && deactivateLabel
  )

  if (!showEdit && !showDeactivate) return null

  return (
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
          {showEdit ? (
            <DropdownMenuItem disabled={editDisabled} onSelect={onEdit}>
              <Pencil className="size-4" />
              {editLabel}
            </DropdownMenuItem>
          ) : null}
          {showDeactivate ? (
            <>
              {showEdit ? <DropdownMenuSeparator /> : null}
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
}
