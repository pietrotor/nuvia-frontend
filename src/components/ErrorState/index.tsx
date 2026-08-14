import {
  AlertTriangle,
  Button,
  CalendarDays,
  Card,
  CardContent,
  RefreshCw,
  RotateCcw
} from 'design-system-eduno'
import { motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

import { AppRoutesEnum, resolveRoutePath } from '@/utils'

import { ERROR_STATE_COPY } from './constants'
import type { IErrorStateProps } from './types'
import { getErrorCode } from './utils/getErrorCode'
import { getErrorDetail } from './utils/getErrorDetail'

const ENTRANCE_DURATION = 0.18
const ENTRANCE_OFFSET = 4

/**
 * What a crash looks like in the panel: a flagged slip on the desk, not a dead screen.
 * `page` keeps the shell around it; `screen` is the last resort when the shell is what
 * fell. Both carry the same code so support can be given over WhatsApp.
 */
export const ErrorState = ({
  error,
  variant = 'page',
  onRetry
}: IErrorStateProps) => {
  const shouldReduceMotion = useReducedMotion()
  const navigate = useNavigate()
  const copy = ERROR_STATE_COPY[variant]
  const code = getErrorCode(error)
  const detail = import.meta.env.DEV ? getErrorDetail(error) : null

  const handleReload = () => {
    window.location.reload()
  }

  // Escaping a broken shell has to leave the broken render behind, so it goes through the
  // browser instead of the router. Buttons rather than links on purpose: `Button asChild`
  // throws in the installed design system, and this is the one screen that cannot crash.
  const handleGoHome = () => {
    const agendaPath = resolveRoutePath(AppRoutesEnum.AGENDA)

    if (variant === 'screen') {
      window.location.assign(agendaPath)
      return
    }

    navigate(agendaPath)
  }

  const entrance = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : ENTRANCE_OFFSET },
    animate: { opacity: 1, y: 0 },
    transition: { duration: ENTRANCE_DURATION, ease: 'easeOut' as const }
  }

  const body = (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-3.5">
        <AlertTriangle
          className="mt-0.5 size-5 shrink-0 text-destructive"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {copy.title}
          </h2>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            {copy.description}
          </p>
        </div>
      </div>

      {detail ? (
        <details>
          <summary className="w-fit cursor-pointer list-none text-xs font-medium text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground">
            {ERROR_STATE_COPY.detailLabel}
          </summary>
          <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-md bg-muted/40 p-3 text-xs leading-relaxed">
            {detail}
          </pre>
        </details>
      ) : null}

      <div className="flex flex-col gap-1 rounded-md bg-muted/40 px-3.5 py-3">
        <p className="text-xs font-medium text-foreground">
          {ERROR_STATE_COPY.codeLabel}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="select-all text-sm font-semibold tracking-[0.12em] text-foreground">
            {code}
          </span>
          <span className="text-xs text-muted-foreground">
            {ERROR_STATE_COPY.guidance}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:justify-end">
        <div className="flex flex-wrap items-center gap-2">
          {onRetry ? (
            <Button
              size="sm"
              className="group flex-1 sm:flex-none"
              onClick={onRetry}
            >
              <RotateCcw
                className="size-4 transition-transform duration-200 group-hover:-rotate-45"
                aria-hidden="true"
              />
              {ERROR_STATE_COPY.retry}
            </Button>
          ) : (
            <Button
              size="sm"
              className="group flex-1 sm:flex-none"
              onClick={handleReload}
            >
              <RefreshCw
                className="size-4 transition-transform duration-200 group-hover:rotate-90"
                aria-hidden="true"
              />
              {ERROR_STATE_COPY.reload}
            </Button>
          )}

          <Button
            size="sm"
            variant="outline"
            className="flex-1 sm:flex-none"
            onClick={handleGoHome}
          >
            <CalendarDays className="size-4" aria-hidden="true" />
            {ERROR_STATE_COPY.goHome}
          </Button>
        </div>
      </div>
    </div>
  )

  if (variant === 'screen') {
    return (
      <main className="grid min-h-screen place-items-center px-6 py-12">
        <motion.div {...entrance} role="alert" className="w-full max-w-xl">
          {body}
        </motion.div>
      </main>
    )
  }

  return (
    <motion.section {...entrance} className="p-4 md:p-0">
      <Card role="alert" className="max-w-2xl">
        <CardContent className="p-6 pt-6 sm:p-8 sm:pt-8">{body}</CardContent>
      </Card>
    </motion.section>
  )
}
