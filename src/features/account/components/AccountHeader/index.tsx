import { Button, LogOut } from 'design-system-eduno'

import { DetailHeader } from '@/components/DetailHeader'
import { useLogout } from '@/features/auth/hooks'
import { ProfessionalAvatar } from '@/features/professionals'
import { useCurrentTenant } from '@/features/tenants'

import { ACCOUNT_COPY, ACCOUNT_ROLE_LABELS } from '../../constants'

import type { IAccountHeaderProps } from './types'

/**
 * Who is signed in, before anything else: the same identity a professional gets on a ficha,
 * so the owner recognises herself the way she recognises her team.
 */
export const AccountHeader = ({ user }: IAccountHeaderProps) => {
  const logout = useLogout()
  const tenantQuery = useCurrentTenant({
    config: { enabled: Boolean(user.tenantId) }
  })

  const meta = [ACCOUNT_ROLE_LABELS[user.role], tenantQuery.data?.name]
    .filter(Boolean)
    .join(' · ')

  return (
    <DetailHeader
      title={user.name}
      meta={meta}
      avatar={
        <ProfessionalAvatar
          name={user.name}
          className="size-14 shrink-0"
          fallbackClassName="text-base"
        />
      }
      actions={
        <Button
          type="button"
          variant="ghost"
          onClick={logout}
          className="-ml-3 gap-2 text-muted-foreground hover:text-foreground sm:ml-0"
        >
          <LogOut className="size-4" aria-hidden />
          {ACCOUNT_COPY.logout}
        </Button>
      }
    />
  )
}
