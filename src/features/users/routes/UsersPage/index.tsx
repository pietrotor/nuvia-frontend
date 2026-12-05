import { useCallback, useMemo, useState } from 'react'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ResourceListPage } from '@/components/ResourceListPage'
import { useAuthStore } from '@/features/auth/store'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { useNotifications } from '@/hooks/useNotifications'
import { useResourceTable } from '@/hooks/useResourceTable'
import { getApiError } from '@/utils/getApiError'

import { UserFormDrawer } from '../../components/UserFormDrawer'
import { USERS_COPY } from '../../constants'
import { useUserColumns } from '../../hooks/useUserColumns'
import { useDeactivateUser, useUsers } from '../../services'
import type { ITenantUser } from '../../types'

export const UsersPage = () => {
  const { countryCode } = useBusinessCountry()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const currentUser = useAuthStore(state => state.user)
  const usersQuery = useUsers()
  const deactivateMutation = useDeactivateUser()

  const [drawerUser, setDrawerUser] = useState<ITenantUser | null | undefined>(
    undefined
  )
  const [userToDeactivate, setUserToDeactivate] = useState<ITenantUser | null>(
    null
  )

  const searchFields = useMemo(
    () => [
      (user: ITenantUser) => user.name,
      (user: ITenantUser) => user.email,
      (user: ITenantUser) => user.phone
    ],
    []
  )

  const sortAccessors = useMemo(
    () => ({
      name: (user: ITenantUser) => user.name.toLowerCase(),
      role: (user: ITenantUser) => user.role
    }),
    []
  )

  const { rows, configuration, sortableColumnIds } = useResourceTable({
    data: usersQuery.data,
    searchFields,
    sortAccessors,
    searchLabel: USERS_COPY.searchLabel,
    phoneCountry: countryCode
  })

  const openCreate = useCallback(() => setDrawerUser(null), [])
  const openEdit = useCallback((user: ITenantUser) => setDrawerUser(user), [])
  const closeDrawer = useCallback(() => setDrawerUser(undefined), [])

  const columns = useUserColumns({
    currentUserId: currentUser?.id,
    onEdit: openEdit,
    onDeactivate: setUserToDeactivate,
    businessCountry: countryCode
  })

  const deactivate = async () => {
    if (!userToDeactivate) return

    if (userToDeactivate.id === currentUser?.id) {
      addErrorNotification(USERS_COPY.cannotDeactivateSelf)
      setUserToDeactivate(null)
      return
    }

    try {
      await deactivateMutation.mutateAsync(userToDeactivate.id)
      addSuccessNotification(USERS_COPY.deactivated)
      setUserToDeactivate(null)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  return (
    <ResourceListPage
      title={USERS_COPY.title}
      description={USERS_COPY.description}
      addLabel={USERS_COPY.add}
      onAdd={openCreate}
      isCatalogueEmpty={(usersQuery.data?.length ?? 0) === 0}
      empty={{
        title: USERS_COPY.emptyTitle,
        description: USERS_COPY.emptyDescription,
        actionLabel: USERS_COPY.add
      }}
      loadError={usersQuery.error ? USERS_COPY.loadError : null}
      retryLabel={USERS_COPY.retry}
      onRetry={() => void usersQuery.refetch()}
      data={rows}
      columns={columns}
      configuration={configuration}
      sortableColumnIds={sortableColumnIds}
      isLoading={usersQuery.isLoading}
      isFetching={usersQuery.isFetching}
      onRowClick={openEdit}
      isRowClickable={user => user.isActive}
    >
      {drawerUser !== undefined ? (
        <UserFormDrawer user={drawerUser} onClose={closeDrawer} />
      ) : null}

      <ConfirmDialog
        isOpen={Boolean(userToDeactivate)}
        question={
          userToDeactivate
            ? USERS_COPY.deactivateQuestion(userToDeactivate.name)
            : ''
        }
        confirmLabel={USERS_COPY.deactivateConfirm}
        variant="destructive"
        isPending={deactivateMutation.isPending}
        onConfirm={() => void deactivate()}
        onClose={() => setUserToDeactivate(null)}
      />
    </ResourceListPage>
  )
}
