import { useAuthStore } from '@/features/auth/store'

import { AccessSection, AccountHeader, ProfileSection } from '../../components'

export const AccountPage = () => {
  const user = useAuthStore(state => state.user)

  // The route sits behind the session guard, which only renders once the user is known.
  if (!user) return null

  return (
    <div className="flex w-full flex-col gap-10 p-4 md:p-0 lg:gap-14">
      <AccountHeader user={user} />
      <ProfileSection user={user} />
      <AccessSection email={user.email} />
    </div>
  )
}
