import { useQueryClient } from '@tanstack/react-query'
import { Alert, Searchbar } from 'design-system-eduno'
import { useCallback, useMemo, useState } from 'react'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ResourceListShell } from '@/components/ResourceListShell'
import {
  useActiveBranch,
  useBranchProfessionals,
  type IBranchProfessional
} from '@/features/branches'
import { useServices } from '@/features/services'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { useNotifications } from '@/hooks/useNotifications'
import { usePagination } from '@/hooks/usePagination'
import { getApiError } from '@/utils/getApiError'
import { toBusinessWeekday } from '@/utils/toBusinessWeekday'

import { ProfessionalFormDrawer } from '../../components/ProfessionalFormDrawer'
import { ProfessionalsGrid } from '../../components/ProfessionalsGrid'
import { PROFESSIONALS_COPY } from '../../constants'
import { useTeamDayLoad } from '../../hooks/useTeamDayLoad'
import { useUpdateProfessional } from '../../services'
import { SEARCHABLE_FROM } from './constants'

export const ProfessionalsPage = () => {
  const queryClient = useQueryClient()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const { branch, isLoading: isBranchLoading, error: branchError } =
    useActiveBranch()
  const team = useBranchProfessionals({ branchId: branch?.id ?? null })
  const servicesQuery = useServices()
  const appointmentsByProfessionalId = useTeamDayLoad({
    branchId: branch?.id ?? null
  })
  const updateMutation = useUpdateProfessional()
  const timeZone = useBusinessTimezone()
  const { values, filters } = usePagination()

  const [drawerProfessional, setDrawerProfessional] = useState<
    IBranchProfessional | null | undefined
  >(undefined)
  const [professionalToDeactivate, setProfessionalToDeactivate] =
    useState<IBranchProfessional | null>(null)

  const today = toBusinessWeekday(timeZone)

  const serviceNamesByProfessionalId = useMemo(() => {
    const names = new Map<string, string[]>()

    for (const service of servicesQuery.data ?? []) {
      for (const professionalId of service.professionalIds) {
        const current = names.get(professionalId)
        if (current) current.push(service.name)
        else names.set(professionalId, [service.name])
      }
    }

    return names
  }, [servicesQuery.data])

  // Whoever is on the book comes first; someone deactivated is history, not a peer.
  const orderedProfessionals = useMemo(
    () =>
      [...team.professionals].sort(
        (left, right) =>
          Number(right.isActive) - Number(left.isActive) ||
          left.name.localeCompare(right.name, 'es')
      ),
    [team.professionals]
  )

  const visibleProfessionals = useMemo(() => {
    const term = values.querySearch.trim().toLowerCase()
    if (!term) return orderedProfessionals

    return orderedProfessionals.filter(professional => {
      if (professional.name.toLowerCase().includes(term)) return true

      return (serviceNamesByProfessionalId.get(professional.id) ?? []).some(
        name => name.toLowerCase().includes(term)
      )
    })
  }, [orderedProfessionals, serviceNamesByProfessionalId, values.querySearch])

  const openCreate = useCallback(() => setDrawerProfessional(null), [])
  const openEdit = useCallback(
    (professional: IBranchProfessional) => setDrawerProfessional(professional),
    []
  )
  const closeDrawer = useCallback(() => setDrawerProfessional(undefined), [])

  const deactivate = async () => {
    if (!professionalToDeactivate) return

    try {
      await updateMutation.mutateAsync({
        id: professionalToDeactivate.id,
        payload: { isActive: false }
      })
      addSuccessNotification(PROFESSIONALS_COPY.deactivated)
      setProfessionalToDeactivate(null)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  const isLoading = team.isLoading || isBranchLoading
  const hasLoadError = Boolean(team.error || branchError)
  const showNoBranchAlert = !isBranchLoading && !branch
  const showSearch =
    !isLoading && team.professionals.length >= SEARCHABLE_FROM

  const retry = () => {
    void queryClient.invalidateQueries({ queryKey: ['professionals'] })
    void queryClient.invalidateQueries({ queryKey: ['branches'] })
  }

  return (
    <ResourceListShell
      title={PROFESSIONALS_COPY.title}
      description={PROFESSIONALS_COPY.description}
      addLabel={PROFESSIONALS_COPY.add}
      onAdd={openCreate}
      addDisabled={!branch}
      isCatalogueEmpty={Boolean(branch) && team.professionals.length === 0}
      empty={{
        title: PROFESSIONALS_COPY.emptyTitle,
        description: PROFESSIONALS_COPY.emptyDescription,
        actionLabel: PROFESSIONALS_COPY.add
      }}
      loadError={hasLoadError ? PROFESSIONALS_COPY.loadError : null}
      retryLabel={PROFESSIONALS_COPY.retry}
      onRetry={retry}
      isLoading={isLoading}
      showContent={Boolean(branch) || isBranchLoading}
      banner={
        showNoBranchAlert ? (
          <Alert variant="destructive">{PROFESSIONALS_COPY.noBranch}</Alert>
        ) : null
      }
      toolbar={
        showSearch ? (
          <Searchbar
            value={values.query}
            onChange={filters.onChangeQuery}
            onClear={() => filters.onChangeQuery('')}
            placeholder={PROFESSIONALS_COPY.searchLabel}
            maxWidth="sm:max-w-xs"
          />
        ) : null
      }
      content={
        <ProfessionalsGrid
          professionals={visibleProfessionals}
          serviceNamesByProfessionalId={serviceNamesByProfessionalId}
          appointmentsByProfessionalId={appointmentsByProfessionalId}
          today={today}
          isLoading={isLoading}
          onEdit={openEdit}
          onDeactivate={setProfessionalToDeactivate}
        />
      }
    >
      {drawerProfessional !== undefined && branch ? (
        <ProfessionalFormDrawer
          professional={drawerProfessional}
          branchId={branch.id}
          onClose={closeDrawer}
        />
      ) : null}

      <ConfirmDialog
        isOpen={Boolean(professionalToDeactivate)}
        question={
          professionalToDeactivate
            ? PROFESSIONALS_COPY.deactivateQuestion(
                professionalToDeactivate.name
              )
            : ''
        }
        confirmLabel={PROFESSIONALS_COPY.deactivateConfirm}
        variant="destructive"
        isPending={updateMutation.isPending}
        onConfirm={() => void deactivate()}
        onClose={() => setProfessionalToDeactivate(null)}
      />
    </ResourceListShell>
  )
}
