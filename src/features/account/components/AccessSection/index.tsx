import { Lock } from 'design-system-eduno'

import { ACCOUNT_COPY } from '../../constants'
import { AccountSection } from '../AccountSection'

import { PasswordRow } from './components/PasswordRow'
import type { IAccessSectionProps } from './types'

const { access } = ACCOUNT_COPY

/**
 * The two things that open the panel, read as values. The email is shown as text rather
 * than as a disabled input, which reads as an empty field waiting to be filled.
 */
export const AccessSection = ({ email }: IAccessSectionProps) => (
  <AccountSection title={access.title} description={access.description}>
    <div className="divide-y divide-border">
      <div className="flex items-start justify-between gap-4 pb-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="truncate text-sm font-medium text-foreground">
            {email}
          </p>
          <p className="text-pretty text-xs text-muted-foreground">
            {access.emailHint}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 pt-0.5 text-xs text-muted-foreground/70">
          <Lock className="size-3.5" aria-hidden />
          {access.emailLocked}
        </span>
      </div>

      <PasswordRow />
    </div>
  </AccountSection>
)
