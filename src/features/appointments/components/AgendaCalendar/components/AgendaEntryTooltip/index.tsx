import { Tooltip } from 'design-system-eduno'

import { AGENDA_ENTRY_TOOLTIP_DELAY_MS } from '../../constants'
import { AgendaEntryKindEnum } from '../../types'
import { AgendaEntryDetails } from './AgendaEntryDetails'
import type { IAgendaEntryTooltipProps } from './types'

/**
 * Hover preview of an entry of the grid. It only repeats what the card had to drop for
 * lack of room, so nothing lives behind the hover: the same appointment opens with a
 * click, and the card carries it all in its `aria-label` for whoever does not hover.
 * Nothing in here can be clicked — the click belongs to the entry underneath.
 */
export const AgendaEntryTooltip = ({
  event,
  children
}: IAgendaEntryTooltipProps) => {
  // The stretch being picked already prints its own range, and it is not an entry yet.
  if (event.kind === AgendaEntryKindEnum.SELECTION) return <>{children}</>

  return (
    <Tooltip
      variant="panel"
      side="right"
      align="start"
      sideOffset={10}
      collisionPadding={12}
      delayDuration={AGENDA_ENTRY_TOOLTIP_DELAY_MS}
      disableHoverableContent
      className="pointer-events-none w-72"
      content={<AgendaEntryDetails event={event} />}
    >
      <div className="h-full min-w-0">{children}</div>
    </Tooltip>
  )
}
