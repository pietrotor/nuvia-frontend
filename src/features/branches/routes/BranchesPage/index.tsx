import { useCallback, useMemo, useState } from 'react'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ResourceListPage } from '@/components/ResourceListPage'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { useNotifications } from '@/hooks/useNotifications'
import { useResourceTable } from '@/hooks/useResourceTable'
import { routerManager } from '@/routes'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { formatWeeklyHours } from '@/utils/formatWeeklyHours'
import { getApiError } from '@/utils/getApiError'

import { BRANCHES_COPY } from '../../constants'
import { useBranchColumns } from '../../hooks/useBranchColumns'
import { useBranches, useUpdateBranch } from '../../services'
import type { IBranch } from '../../types'

export const BranchesPage = () => {
  const { countryCode } = useBusinessCountry()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const branchesQuery = useBranches()
  const updateMutation = useUpdateBranch()

  const [branchToDeactivate, setBranchToDeactivate] = useState<IBranch | null>(
    null
  )

  const searchFields = useMemo(
    () => [(branch: IBranch) => branch.name, (branch: IBranch) => branch.phone],
    []
  )

  const sortAccessors = useMemo(
    () => ({
      name: (branch: IBranch) => branch.name.toLowerCase(),
      phone: (branch: IBranch) => branch.phone ?? '',
      weeklyHours: (branch: IBranch) => formatWeeklyHours(branch.weeklyHours)
    }),
    []
  )

  const { rows, configuration, sortableColumnIds } = useResourceTable({
    data: branchesQuery.data,
    searchFields,
    sortAccessors,
    searchLabel: BRANCHES_COPY.searchLabel,
    phoneCountry: countryCode
  })

  const openCreate = useCallback(
    () => routerManager.to({ name: AppRoutesEnum.BRANCH_NEW }),
    []
  )

  const openEdit = useCallback(
    (branch: IBranch) =>
      routerManager.to({
        name: AppRoutesEnum.BRANCH_DETAIL,
        params: { branchId: branch.id }
      }),
    []
  )

  const columns = useBranchColumns({
    onEdit: openEdit,
    onDeactivate: setBranchToDeactivate,
    businessCountry: countryCode
  })

  const deactivate = async () => {
    if (!branchToDeactivate) return

    try {
      await updateMutation.mutateAsync({
        id: branchToDeactivate.id,
        payload: { isActive: false }
      })
      addSuccessNotification(BRANCHES_COPY.deactivated)
      setBranchToDeactivate(null)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  return (
    <ResourceListPage
      title={BRANCHES_COPY.title}
      description={BRANCHES_COPY.description}
      addLabel={BRANCHES_COPY.add}
      onAdd={openCreate}
      isCatalogueEmpty={(branchesQuery.data?.length ?? 0) === 0}
      empty={{
        title: BRANCHES_COPY.emptyTitle,
        description: BRANCHES_COPY.emptyDescription,
        actionLabel: BRANCHES_COPY.add
      }}
      loadError={branchesQuery.error ? BRANCHES_COPY.loadError : null}
      retryLabel={BRANCHES_COPY.retry}
      onRetry={() => void branchesQuery.refetch()}
      data={rows}
      columns={columns}
      configuration={configuration}
      sortableColumnIds={sortableColumnIds}
      isLoading={branchesQuery.isLoading}
      isFetching={branchesQuery.isFetching}
      onRowClick={openEdit}
    >
      <ConfirmDialog
        isOpen={Boolean(branchToDeactivate)}
        question={
          branchToDeactivate
            ? BRANCHES_COPY.deactivateQuestion(branchToDeactivate.name)
            : ''
        }
        confirmLabel={BRANCHES_COPY.deactivateConfirm}
        variant="destructive"
        isPending={updateMutation.isPending}
        onConfirm={() => void deactivate()}
        onClose={() => setBranchToDeactivate(null)}
      />
    </ResourceListPage>
  )
}
