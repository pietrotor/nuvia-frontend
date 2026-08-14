import { useMemo } from 'react'

import { useProfessionals } from '@/features/professionals'

import { useBranchAssignments } from '../../services/useBranchAssignments'
import type { IBranchProfessional } from '../../types'

interface IUseBranchProfessionalsOptions {
  branchId: string | null
}

/**
 * The team of one location: who they are, from the catalogue of the business, and the
 * shift they work here, from their assignment. The two travel apart because a
 * professional can work different hours at each branch.
 *
 * @returns Only professionals assigned to the branch. `isActive` means available here, so
 * someone taken off this location reads as inactive even if they still work elsewhere.
 */
export const useBranchProfessionals = ({
  branchId
}: IUseBranchProfessionalsOptions) => {
  const professionalsQuery = useProfessionals()
  const assignmentsQuery = useBranchAssignments({ branchId })

  const professionals = useMemo<IBranchProfessional[]>(() => {
    const assignments = assignmentsQuery.data ?? []

    return (professionalsQuery.data ?? []).flatMap(professional => {
      const assignment = assignments.find(
        candidate => candidate.professionalId === professional.id
      )
      if (!assignment) return []

      return [
        {
          ...professional,
          weeklyHours: assignment.weeklyHours,
          isActive: professional.isActive && assignment.isActive
        }
      ]
    })
  }, [professionalsQuery.data, assignmentsQuery.data])

  return {
    professionals,
    isLoading: professionalsQuery.isLoading || assignmentsQuery.isLoading,
    error: professionalsQuery.error ?? assignmentsQuery.error
  }
}
