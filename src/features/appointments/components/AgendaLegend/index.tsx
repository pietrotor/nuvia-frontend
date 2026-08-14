import { cn } from '@/utils/cn'

import {
  APPOINTMENT_STATUS_META,
  APPOINTMENT_STATUS_ORDER
} from '../../constants'

export const AgendaLegend = () => (
  <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
    {APPOINTMENT_STATUS_ORDER.map(status => (
      <li
        key={status}
        className="flex items-center gap-1.5 text-xs text-muted-foreground"
      >
        <span
          aria-hidden
          className={cn(
            'size-2 rounded-full',
            APPOINTMENT_STATUS_META[status].accent
          )}
        />
        {APPOINTMENT_STATUS_META[status].label}
      </li>
    ))}
  </ul>
)
