import type {
  IBranch,
  IBranchAssignment
} from '@/features/branches'

import type {
  IProfessional,
  IProfessionalBranchAssignment,
  ITeamRosterProfessional
} from '../../types'
import { mergeAssignmentHours } from '../mergeAssignmentHours'

/**
 * Joins the tenant catalogue to per-branch schedules without turning either API response
 * into a second source of truth.
 */
export const toRosterProfessionals = (
  professionals: IProfessional[],
  branches: IBranch[],
  assignments: IBranchAssignment[],
  branchId: string | null
): ITeamRosterProfessional[] => {
  const branchNames = new Map(
    branches.map(branch => [branch.id, branch.name] as const)
  )
  const assignmentsByProfessional = new Map<
    string,
    IProfessionalBranchAssignment[]
  >()

  for (const assignment of assignments) {
    const branchName = branchNames.get(assignment.branchId)
    if (!branchName) continue

    const item: IProfessionalBranchAssignment = {
      ...assignment,
      branchName
    }
    const current = assignmentsByProfessional.get(assignment.professionalId)
    if (current) current.push(item)
    else assignmentsByProfessional.set(assignment.professionalId, [item])
  }

  return professionals.flatMap(professional => {
    const branchAssignments =
      assignmentsByProfessional.get(professional.id) ?? []
    const selectedAssignment = branchId
      ? branchAssignments.find(assignment => assignment.branchId === branchId)
      : null

    if (branchId && !selectedAssignment) return []

    const activeAssignments = branchAssignments.filter(
      assignment => assignment.isActive
    )
    const scopeAssignments = branchId
      ? selectedAssignment
        ? [selectedAssignment]
        : []
      : activeAssignments.length > 0
        ? activeAssignments
        : branchAssignments

    return [
      {
        ...professional,
        branchAssignments,
        scopeAssignments,
        weeklyHours: mergeAssignmentHours(scopeAssignments),
        isActiveInScope:
          professional.isActive &&
          scopeAssignments.some(assignment => assignment.isActive)
      }
    ]
  })
}
