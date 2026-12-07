import type { IDaySeparatorProps } from './types'

export const DaySeparator = ({ label }: IDaySeparatorProps) => (
  <li className="flex justify-center py-1" role="presentation">
    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground first-letter:uppercase">
      {label}
    </span>
  </li>
)
