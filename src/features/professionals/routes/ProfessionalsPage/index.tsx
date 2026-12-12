import { useQueryClient } from '@tanstack/react-query'
import { Alert, Searchbar } from 'design-system-eduno'
import { useCallback, useMemo, useState } from 'react'

import { BranchSelector } from '@/components/BranchSelector'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { ResourceListShell } from '@/components/ResourceListShell'
import {
  useAssignProfessionalToBranch,
  useActiveBranch,
  type IBranchProfessional
} from '@/features/branches'
import { useServices } from '@/features/services'
import { DEFAULT_WEEKLY_HOURS } from '@/components/WeeklyHoursField/defaults'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { useNotifications } from '@/hooks/useNotifications'
import { usePagination } from '@/hooks/usePagination'
import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'
import { getApiError } from '@/utils/getApiError'
import { toBusinessWeekday } from '@/utils/toBusinessWeekday'

import { ProfessionalFormDrawer } from '../../components/ProfessionalFormDrawer'
import { ProfessionalsGrid } from '../../components/ProfessionalsGrid'
import { PROFESSIONALS_COPY } from '../../constants'
import { useCalendarReturnNotice } from '../../hooks/useCalendarReturnNotice'
import { useTeamDayLoad } from '../../hooks/useTeamDayLoad'
import { useTeamRoster } from '../../hooks/useTeamRoster'
import { useUpdateProfessional } from '../../services'
import type { ITeamRosterProfessional } from '../../types'
import { canReactivate, toReactivationPlan } from '../../utils/toReactivationPlan'
import { SEARCHABLE_FROM } from './constants'
import type { IProfessionalDrawerTarget } from './types'

export const ProfessionalsPage = () => {
  useCalendarReturnNotice()
  const { professionalsNav } = useTradeVocabulary()
  const queryClient = useQueryClient()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const {
    branch,
    branches,
    setBranchId,
    showSelector: showBranchSelector,
    isLoading: isBranchLoading,
    error: branchError
  } = useActiveBranch()
  const [scopeBranchId, setScopeBranchId] = useState<
    string | null | undefined
  >(undefined)
  const selectedBranchId =
    scopeBranchId === undefined ? (branch?.id ?? null) : scopeBranchId
  const team = useTeamRoster({ branchId: selectedBranchId })
  const servicesQuery = useServices()
  const appointmentsByProfessionalId = useTeamDayLoad({
    branchId: selectedBranchId,
    enabled: !isBranchLoading && branches.length > 0
  })
  const updateMutation = useUpdateProfessional()
  const assignMutation = useAssignProfessionalToBranch()
  const timeZone = useBusinessTimezone()
  const { values, filters } = usePagination()

  const [drawerTarget, setDrawerTarget] = useState<
    IProfessionalDrawerTarget | undefined
  >(undefined)
  const [professionalToDeactivate, setProfessionalToDeactivate] =
    useState<ITeamRosterProfessional | null>(null)
  const [reactivatingProfessionalId, setReactivatingProfessionalId] = useState<
    string | null
  >(null)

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
          Number(right.isActiveInScope) - Number(left.isActiveInScope) ||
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

  const openCreate = useCallback(() => {
    if (!branch) return
    setDrawerTarget({
      professional: null,
      branchId: branch.id,
      branchName: branch.name
    })
  }, [branch])

  const openEdit = useCallback(
    (professional: ITeamRosterProfessional) => {
      const preferredBranchId = selectedBranchId ?? branch?.id
      const assignment =
        professional.branchAssignments.find(
          item => item.branchId === preferredBranchId
        ) ??
        professional.branchAssignments.find(item => item.isActive) ??
        professional.branchAssignments[0]
      const targetBranch =
        branches.find(item => item.id === assignment?.branchId) ?? branch

      if (!targetBranch) return

      const drawerProfessional: IBranchProfessional = {
        id: professional.id,
        name: professional.name,
        specialty: professional.specialty,
        bio: professional.bio,
        avatarUrl: professional.avatarUrl,
        isActive: professional.isActive,
        weeklyHours: assignment?.weeklyHours ?? DEFAULT_WEEKLY_HOURS
      }

      setDrawerTarget({
        professional: drawerProfessional,
        branchId: targetBranch.id,
        branchName: targetBranch.name
      })
    },
    [branch, branches, selectedBranchId]
  )
  const closeDrawer = useCallback(() => setDrawerTarget(undefined), [])

  // "Todas" is scenery for this screen only; choosing a real branch moves the whole panel,
  // so the agenda opens on the same floor the owner was just looking at.
  const changeBranchScope = (branchId: string | null) => {
    setScopeBranchId(branchId)
    if (branchId) setBranchId(branchId)
  }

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

  // Being off the book has two independent causes, and the row offers one button: this
  // undoes both in the same action, so nobody is left needing a second click to be bookable.
  const reactivate = async (professional: ITeamRosterProfessional) => {
    const plan = toReactivationPlan(professional, selectedBranchId)
    if (!canReactivate(plan)) return

    setReactivatingProfessionalId(professional.id)

    try {
      if (plan.restoreProfessional) {
        await updateMutation.mutateAsync({
          id: professional.id,
          payload: { isActive: true }
        })
      }

      for (const assignment of plan.assignments) {
        await assignMutation.mutateAsync({
          branchId: assignment.branchId,
          professionalId: professional.id,
          payload: {
            weeklyHours: assignment.weeklyHours,
            isActive: true
          }
        })
      }

      addSuccessNotification(
        plan.restoreProfessional
          ? PROFESSIONALS_COPY.reactivated
          : PROFESSIONALS_COPY.assignmentsReactivated(plan.assignments.length)
      )
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    } finally {
      setReactivatingProfessionalId(null)
    }
  }

  const isLoading = team.isLoading || isBranchLoading
  const hasLoadError = Boolean(team.error || branchError)
  const showNoBranchAlert = !isBranchLoading && !branch
  const showSearch =
    !isLoading && team.professionals.length >= SEARCHABLE_FROM
  const selectedBranch = branches.find(item => item.id === selectedBranchId)
  const description = selectedBranch
    ? PROFESSIONALS_COPY.branchDescription(selectedBranch.name)
    : PROFESSIONALS_COPY.description
  const hasSearchTerm = Boolean(values.querySearch.trim())
  const emptyTitle = hasSearchTerm
    ? PROFESSIONALS_COPY.card.noResultsTitle
    : PROFESSIONALS_COPY.card.branchEmptyTitle
  const emptyDescription = hasSearchTerm
    ? PROFESSIONALS_COPY.card.noResultsDescription
    : PROFESSIONALS_COPY.card.branchEmptyDescription

  const retry = () => {
    void queryClient.invalidateQueries({ queryKey: ['professionals'] })
    void queryClient.invalidateQueries({ queryKey: ['branches'] })
  }

  return (
    <ResourceListShell
      title={professionalsNav}
      description={description}
      addLabel={PROFESSIONALS_COPY.add}
      onAdd={openCreate}
      addDisabled={!branch}
      isCatalogueEmpty={Boolean(branch) && team.catalogueSize === 0}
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
        showBranchSelector || showSearch ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {showBranchSelector ? (
              <BranchSelector
                branches={branches}
                value={selectedBranchId}
                onChange={changeBranchScope}
                allLabel={PROFESSIONALS_COPY.allBranches}
                ariaLabel={PROFESSIONALS_COPY.branchFilterLabel}
                className="w-full sm:w-56"
              />
            ) : null}

            {showSearch ? (
              <Searchbar
                value={values.query}
                onChange={filters.onChangeQuery}
                onClear={() => filters.onChangeQuery('')}
                placeholder={PROFESSIONALS_COPY.searchLabel}
                maxWidth="sm:max-w-xs"
              />
            ) : null}
          </div>
        ) : null
      }
      content={
        <ProfessionalsGrid
          professionals={visibleProfessionals}
          serviceNamesByProfessionalId={serviceNamesByProfessionalId}
          appointmentsByProfessionalId={appointmentsByProfessionalId}
          today={today}
          selectedBranchId={selectedBranchId}
          showBranches={showBranchSelector && !selectedBranchId}
          reactivatingProfessionalId={reactivatingProfessionalId}
          emptyTitle={emptyTitle}
          emptyDescription={emptyDescription}
          isLoading={isLoading}
          onEdit={openEdit}
          onDeactivate={setProfessionalToDeactivate}
          onReactivate={professional => void reactivate(professional)}
        />
      }
    >
      {drawerTarget ? (
        <ProfessionalFormDrawer
          professional={drawerTarget.professional}
          branchId={drawerTarget.branchId}
          branchName={drawerTarget.branchName}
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
