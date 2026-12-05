import { useEffect } from 'react'
import {
  Avatar,
  AvatarFallback,
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  X
} from 'design-system-eduno'

import { useDisclosure } from '@/hooks'
import { cn } from '@/utils/cn'

import { ADMIN_MOBILE_NAV_COPY } from './constants'
import type { IAdminMobileNavProps } from './types'

const DESKTOP_QUERY = '(min-width: 1024px)'

/**
 * The panel navigation on a phone. It is not the desktop sidebar in a drawer: there is no
 * room to spend a tap on opening a group, so every destination is on screen at once, and
 * the collapse rail — which has nothing to collapse into here — is gone with it.
 */
export const AdminMobileNav = ({
  groups,
  actions,
  avatar
}: IAdminMobileNavProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure()

  // The trigger lives below `lg`, so a viewport that grows past it would strand an open
  // drawer over a layout that already shows the sidebar.
  useEffect(() => {
    if (!isOpen) return

    const desktop = window.matchMedia(DESKTOP_QUERY)
    const handleChange = () => desktop.matches && onClose()

    handleChange()
    desktop.addEventListener('change', handleChange)

    return () => desktop.removeEventListener('change', handleChange)
  }, [isOpen, onClose])

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-canvas px-2 lg:hidden">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11 shrink-0"
          aria-label={ADMIN_MOBILE_NAV_COPY.openMenu}
          aria-expanded={isOpen}
          aria-controls="admin-mobile-nav"
          onClick={() => onOpen()}
        >
          {/* The design system ships no hamburger glyph, and lucide is not a dependency of
              the app, so the three bars are drawn here. */}
          <span className="flex flex-col gap-[5px]" aria-hidden>
            <span className="h-0.5 w-[18px] rounded-full bg-foreground" />
            <span className="h-0.5 w-[18px] rounded-full bg-foreground" />
            <span className="h-0.5 w-[18px] rounded-full bg-foreground" />
          </span>
        </Button>

        <img
          src="/assets/images/logo.png"
          alt=""
          className="h-7 w-auto max-w-[132px] object-contain"
        />
      </header>

      <Sheet open={isOpen} onOpenChange={open => (open ? onOpen() : onClose())}>
        <SheetContent
          id="admin-mobile-nav"
          side="left"
          className="flex w-[17.5rem] max-w-[86vw] flex-col gap-0 overflow-hidden p-0 [&>button]:hidden"
          aria-describedby={undefined}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{ADMIN_MOBILE_NAV_COPY.menuTitle}</SheetTitle>
          </SheetHeader>

          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border pl-4 pr-2">
            <img
              src="/assets/images/logo.png"
              alt=""
              className="h-7 w-auto max-w-[132px] object-contain"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-11 shrink-0"
              aria-label={ADMIN_MOBILE_NAV_COPY.closeMenu}
              onClick={onClose}
            >
              <X className="size-5 text-muted-foreground" aria-hidden />
            </Button>
          </div>

          <nav
            aria-label={ADMIN_MOBILE_NAV_COPY.navLabel}
            className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-3 py-4"
          >
            {groups.map(group => (
              <div key={group.title} className="flex flex-col gap-1">
                <p className="px-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground/70">
                  {group.title}
                </p>

                <ul className="flex flex-col gap-0.5">
                  {group.routes.map(route => (
                    <li key={route.id ?? route.title}>
                      <button
                        type="button"
                        onClick={() => {
                          route.onClick()
                          onClose()
                        }}
                        aria-current={route.isActive ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-muted/60',
                          route.isActive
                            ? 'bg-primary/5 font-medium text-foreground'
                            : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
                        )}
                      >
                        <span
                          className={cn(
                            'inline-flex shrink-0 items-center justify-center [&>svg]:size-5',
                            route.isActive
                              ? 'text-primary'
                              : 'text-muted-foreground'
                          )}
                        >
                          {route.icon}
                        </span>
                        <span className="truncate">{route.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <ul className="flex shrink-0 flex-col gap-0.5 border-t border-border px-3 py-2">
            {actions.map(action => (
              <li key={action.title}>
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    action.onClick()
                  }}
                  className={cn(
                    'flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    action.variant === 'danger'
                      ? 'text-muted-foreground hover:bg-destructive/10 hover:text-destructive active:bg-destructive/10'
                      : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground active:bg-muted/60'
                  )}
                >
                  <span className="inline-flex shrink-0 items-center justify-center [&>svg]:size-5">
                    {action.icon}
                  </span>
                  <span className="truncate">{action.title}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-3 border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <Avatar className="size-9 shrink-0">
              <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                {avatar.fallback}
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              {avatar.name ? (
                <span className="truncate text-sm font-medium text-foreground">
                  {avatar.name}
                </span>
              ) : null}
              {avatar.email ? (
                <span className="truncate text-xs text-muted-foreground">
                  {avatar.email}
                </span>
              ) : null}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
