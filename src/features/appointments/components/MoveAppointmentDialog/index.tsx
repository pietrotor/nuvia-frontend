import {
  ArrowRight,
  Button,
  CalendarDays,
  Clock,
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogSizeEnum,
  DialogTitle,
  User
} from 'design-system-eduno'

import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { cn } from '@/utils/cn'

import { APPOINTMENT_DURATION_COPY, MOVE_CONFIRM_COPY } from '../../constants'
import type { IMoveAppointmentDialogProps } from './types'

interface IChangePairProps {
  before: string
  after: string
  /** Whatever else moved with the value, when both ends need it to be read apart. */
  beforeNote?: string
  afterNote?: string
}

const PAIR_LABEL =
  'text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground'

/**
 * The before and after of the one thing the drag changed. The arrow is decoration: the two
 * labels already say which side is which, so it never has to be read out.
 */
const ChangePair = ({
  before,
  after,
  beforeNote,
  afterNote
}: IChangePairProps) => (
  <div className="grid w-fit grid-cols-[auto_auto_auto] items-baseline gap-x-3 gap-y-1 sm:gap-x-4">
    {/* Placed column by column, so a screen reader reads each side as one phrase. */}
    <span className={cn('col-start-1 row-start-1', PAIR_LABEL)}>
      {MOVE_CONFIRM_COPY.before}
    </span>
    <span className="col-start-1 row-start-2 text-xl font-medium tabular-nums text-muted-foreground">
      {before}
    </span>
    {beforeNote && (
      <span className="col-start-1 row-start-3 text-xs text-muted-foreground/70">
        {beforeNote}
      </span>
    )}

    <ArrowRight
      aria-hidden
      className="col-start-2 row-start-2 size-4 self-center text-muted-foreground/70"
    />

    <span className={cn('col-start-3 row-start-1', PAIR_LABEL)}>
      {MOVE_CONFIRM_COPY.after}
    </span>
    <span className="col-start-3 row-start-2 text-2xl font-semibold tabular-nums text-foreground">
      {after}
    </span>
    {afterNote && (
      <span className="col-start-3 row-start-3 text-xs text-muted-foreground">
        {afterNote}
      </span>
    )}
  </div>
)

/**
 * Closes a drag on the grid. A gesture can miss by one row and by one column, so the
 * confirmation is read at a glance instead of parsed: the client and the service name the
 * card that was picked up, and everything else on screen is only what changed.
 */
export const MoveAppointmentDialog = ({
  summary,
  isPending,
  onConfirm,
  onClose
}: IMoveAppointmentDialogProps) => {
  /* This dialog stays mounted between drags, so the exit window has to be told when the
   * payload is gone: left to the default it would still be closing on the next drop, and
   * the drag would be previewed on the grid with nothing on screen to confirm it. */
  const overlay = useAnimatedOverlay({ isOpen: Boolean(summary), onClose })

  if (!summary) return null

  const { day, compactDay, time, endTime, duration, handover, isDurationOnly } =
    summary
  /** Set only while the whole change is the span: then the minutes are the headline. */
  const stretched = isDurationOnly ? duration : null

  return (
    <Dialog
      isOpen={overlay.isOpen}
      onClose={overlay.close}
      size={DialogSizeEnum.MD}
    >
      <DialogHeader>
        <DialogTitle>
          {stretched ? MOVE_CONFIRM_COPY.durationTitle : MOVE_CONFIRM_COPY.title}
        </DialogTitle>
        <DialogDescription>
          {MOVE_CONFIRM_COPY.subject(summary.clientName, summary.serviceName)}
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col gap-4 rounded-lg bg-muted/40 p-4">
        <div className="flex flex-col gap-2.5">
          {/* The day is said once when it holds, and once per side when it does not. */}
          {summary.isSameDay && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays aria-hidden className="size-4 shrink-0" />
              {stretched
                ? MOVE_CONFIRM_COPY.when(day.after, time.after)
                : day.after}
            </p>
          )}

          {stretched ? (
            <ChangePair
              before={APPOINTMENT_DURATION_COPY.minutes(stretched.before)}
              after={APPOINTMENT_DURATION_COPY.minutes(stretched.after)}
              beforeNote={MOVE_CONFIRM_COPY.until(endTime.before)}
              afterNote={MOVE_CONFIRM_COPY.until(endTime.after)}
            />
          ) : (
            <ChangePair
              before={time.before}
              after={time.after}
              beforeNote={summary.isSameDay ? undefined : compactDay.before}
              afterNote={summary.isSameDay ? undefined : compactDay.after}
            />
          )}
        </div>

        {handover && (
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <User aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            {MOVE_CONFIRM_COPY.handover(handover.before, handover.after)}
          </p>
        )}

        {duration && !stretched && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock aria-hidden className="size-4 shrink-0" />
            {MOVE_CONFIRM_COPY.durationChange(duration.before, duration.after)}
          </p>
        )}
      </div>

      <DialogFooter className="gap-2">
        <Button variant="outline" onClick={overlay.close} disabled={isPending}>
          {MOVE_CONFIRM_COPY.back}
        </Button>
        <Button isLoading={isPending} disabled={isPending} onClick={onConfirm}>
          {stretched
            ? MOVE_CONFIRM_COPY.confirmDuration
            : MOVE_CONFIRM_COPY.confirm}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
