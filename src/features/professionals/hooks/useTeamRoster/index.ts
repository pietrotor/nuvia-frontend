import { useQueries } from '@tanstack/react-query'
import { useMemo } from 'react'

import {
  getBranchAssignments,
  useBranches
} from '@/features/branches'

import { useProfessionals } from '../../services'
import { toRosterProfessionals } from '../../utils/toRosterProfessionals'
import type { IUseTeamRosterOptions } from './types'

/**
 * Builds the team read model from the tenant catalogue and all accessible branch
 * assignments. Branch requests start together and remain cached independently.
 */
export const useTeamRoster = ({ branchId }: IUseTeamRosterOptions) => {
  const professionalsQuery = useProfessionals()
  const branchesQuery = useBranches({ params: { activeOnly: true } })
  const branches = useMemo(() => branchesQuery.data ?? [], [branchesQuery.data])

  const assignmentsQuery = useQueries({
    queries: branches.map(branch => ({
      queryKey: ['branches', branch.id, 'professionals'],
      queryFn: () => getBranchAssignments(branch.id)
    })),
    combine: results => ({
      data: results.flatMap(result => result.data ?? []),
      isLoading: results.some(result => result.isPending),
      error: results.find(result => result.error)?.error ?? null
    })
  })

  const professionals = useMemo(
    () =>
      toRosterProfessionals(
        professionalsQuery.data ?? [],
        branches,
        assignmentsQuery.data,
        branchId
      ),
    [assignmentsQuery.data, branchId, branches, professionalsQuery.data]
  )

  return {
    professionals,
    branches,
    catalogueSize: professionalsQuery.data?.length ?? 0,
    isLoading:
      professionalsQuery.isLoading ||
      branchesQuery.isLoading ||
      assignmentsQuery.isLoading,
    error:
      professionalsQuery.error ?? branchesQuery.error ?? assignmentsQuery.error
  }
}
