import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Fragment } from 'react'

import { APPOINTMENT_STATUS_META } from '@/features/appointments'
import { cn } from '@/utils'

import { LOGIN_AGENDA_BASE, LOGIN_ASIDE_COPY } from '../../../../constants'
import { LoginStoryStepEnum } from '../../../../types'
import { CARD_ELEVATION, ENTER_EASE } from '../../constants'
import type { IAgendaPreviewProps } from './types'

/**
 * The day, with the same hours, hairlines and status colours the real agenda draws. The
 * slot the assistant just promised is not there until the loop books it: that arrival —
 * the row sliding in, the count going up, the wash fading off it — is the whole point.
 */
export const AgendaPreview = ({ step, scenario }: IAgendaPreviewProps) => {
  const prefersReducedMotion = useReducedMotion()
  const isBooked = step >= LoginStoryStepEnum.BOOKED

  // Sorting a copy: `sort` is in place, and the base day is a shared module constant.
  const entries = [
    ...LOGIN_AGENDA_BASE,
    ...(isBooked ? [scenario.booked] : [])
  ].sort((a, b) => a.time.localeCompare(b.time))

  const nowIndex = entries.findIndex(entry => entry.time > LOGIN_ASIDE_COPY.now)

  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-card p-5',
        CARD_ELEVATION
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {LOGIN_ASIDE_COPY.today}
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={entries.length}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: ENTER_EASE }}
            className="text-xs tabular-nums text-muted-foreground"
          >
            {LOGIN_ASIDE_COPY.count(entries.length)}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Height of the finished day, held from the start: the booked row has to arrive
       * inside a card that does not resize, or the headline above it jumps every loop. */}
      <ol className="mt-5 flex min-h-[154px] flex-col gap-4">
        <AnimatePresence initial={false}>
          {entries.map((entry, index) => {
            const status = APPOINTMENT_STATUS_META[entry.status]

            return (
              <Fragment key={entry.time}>
                {index === nowIndex ? (
                  <motion.li
                    key="now"
                    layout
                    aria-hidden
                    className="flex items-center gap-3"
                  >
                    <span className="w-10 shrink-0 text-xs font-medium tabular-nums text-primary">
                      {LOGIN_ASIDE_COPY.now}
                    </span>
                    <span className="relative h-px flex-1 bg-primary">
                      {/* Positioning lives on the wrapper so the pulse owns the transform. */}
                      <span className="absolute left-0 top-1/2 -translate-y-1/2">
                        <motion.span
                          className="block h-2 w-2 rounded-full bg-primary"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { scale: [1, 1.35, 1], opacity: [1, 0.7, 1] }
                          }
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        />
                      </span>
                    </span>
                  </motion.li>
                ) : null}

                <motion.li
                  layout
                  initial={
                    entry.isJustBooked ? { opacity: 0, y: -8 } : undefined
                  }
                  animate={entry.isJustBooked ? { opacity: 1, y: 0 } : undefined}
                  exit={entry.isJustBooked ? { opacity: 0, y: -8 } : undefined}
                  transition={{ duration: 0.26, ease: ENTER_EASE }}
                  className="relative flex gap-3"
                >
                  {entry.isJustBooked ? (
                    <motion.span
                      aria-hidden
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{
                        duration: 1.1,
                        delay: 0.3,
                        ease: 'easeOut'
                      }}
                      className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 rounded-md bg-primary/10"
                    />
                  ) : null}

                  <span className="w-10 shrink-0 pt-px text-xs tabular-nums text-muted-foreground">
                    {entry.time}
                  </span>
                  <span
                    aria-hidden
                    className={cn('w-1 shrink-0 rounded-full', status.accent)}
                  />
                  <div className="flex min-w-0 flex-col gap-1">
                    <p className="truncate text-sm font-medium leading-none">
                      {entry.client}
                    </p>
                    <p className="truncate text-xs leading-none text-muted-foreground">
                      {entry.service} · {status.label}
                    </p>
                  </div>
                </motion.li>
              </Fragment>
            )
          })}
        </AnimatePresence>
      </ol>
    </div>
  )
}
