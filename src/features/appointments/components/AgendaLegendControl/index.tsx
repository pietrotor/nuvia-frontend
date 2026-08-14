import {
  Button,
  Info,
  Popover,
  PopoverContent,
  PopoverTrigger
} from 'design-system-eduno'

import { AGENDA_COPY } from '../../constants'
import { AgendaLegend } from '../AgendaLegend'

/** Full legend on desktop; compact popover on narrow screens so the header stays usable. */
export const AgendaLegendControl = () => (
  <>
    <div className="hidden md:block">
      <AgendaLegend />
    </div>

    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={AGENDA_COPY.legendAriaLabel}
        >
          <Info className="size-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto p-3">
        <AgendaLegend />
      </PopoverContent>
    </Popover>
  </>
)
