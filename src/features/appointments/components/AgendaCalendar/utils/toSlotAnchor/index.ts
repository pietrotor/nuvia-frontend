import type { SlotInfo } from 'react-big-calendar'

import type { IAgendaSlotAnchor } from '../../types'

/**
 * Turns what the library reports about a selection into a viewport rectangle the choice
 * popover can sit beside. A drag hands over the rectangle it drew in page coordinates; a
 * tap only hands over the point it happened at.
 */
export const toSlotAnchor = ({
  bounds,
  box
}: Pick<SlotInfo, 'bounds' | 'box'>): IAgendaSlotAnchor | undefined => {
  if (bounds) {
    return {
      top: bounds.top - window.scrollY,
      left: bounds.left - window.scrollX,
      width: bounds.right - bounds.left,
      height: bounds.bottom - bounds.top
    }
  }

  if (box) {
    return { top: box.clientY, left: box.clientX, width: 0, height: 0 }
  }

  return undefined
}
