import {
  Building2,
  CalendarDays,
  Card,
  ChevronRight,
  HandCoins,
  MessageCircleQuestion,
  Smartphone,
  Sparkles
} from 'design-system-eduno'
import type { ComponentType } from 'react'

import { cn } from '@/utils/cn'

import { BUSINESS_CONFIG_COPY, SETTINGS_SECTIONS } from '../../constants'
import { SettingsSectionEnum } from '../../types'

import type { ISettingsNavProps } from './types'

const SECTION_ICONS: Record<
  SettingsSectionEnum,
  ComponentType<{ className?: string }>
> = {
  [SettingsSectionEnum.ASSISTANT]: Sparkles,
  [SettingsSectionEnum.ANSWERS]: MessageCircleQuestion,
  [SettingsSectionEnum.BOOKING]: CalendarDays,
  [SettingsSectionEnum.WHATSAPP]: Smartphone,
  [SettingsSectionEnum.BUSINESS]: Building2,
  [SettingsSectionEnum.PLAN]: HandCoins
}

/**
 * The same six destinations in two shapes. On the phone they are a menu she enters, with
 * the line that says what is inside — she should never have to open a section to find out
 * whether it is the one she was looking for. Beside a wide panel that line would be noise,
 * so the rail keeps the names only and marks the open one with a tonal wash.
 */
export const SettingsNav = ({
  variant,
  selected,
  onSelect,
  className
}: ISettingsNavProps) => {
  if (variant === 'rail') {
    return (
      <nav
        aria-label={BUSINESS_CONFIG_COPY.menuLabel}
        className={cn('flex flex-col gap-0.5', className)}
      >
        {SETTINGS_SECTIONS.map(section => {
          const Icon = SECTION_ICONS[section.id]
          const isActive = section.id === selected

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelect(section.id)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isActive
                  ? 'bg-primary/5 font-medium text-foreground'
                  : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
              )}
            >
              <Icon
                className={cn(
                  'size-4 shrink-0',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              />
              {section.title}
            </button>
          )
        })}
      </nav>
    )
  }

  return (
    <Card className={cn('overflow-hidden', className)}>
      <nav
        aria-label={BUSINESS_CONFIG_COPY.menuLabel}
        className="divide-y divide-border"
      >
        {SETTINGS_SECTIONS.map(section => {
          const Icon = SECTION_ICONS[section.id]

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelect(section.id)}
              className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring active:bg-muted/60"
            >
              <Icon className="size-5 shrink-0 text-muted-foreground" />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">
                  {section.title}
                </span>
                <span className="text-xs leading-snug text-muted-foreground">
                  {section.description}
                </span>
              </span>
              <ChevronRight className="ml-auto size-4 shrink-0 text-muted-foreground" />
            </button>
          )
        })}
      </nav>
    </Card>
  )
}
