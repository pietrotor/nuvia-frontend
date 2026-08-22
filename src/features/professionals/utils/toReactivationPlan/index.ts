import type { ITeamRosterProfessional } from '../../types'
import type { IReactivationPlan } from './types'

/**
 * Everything one "Reactivar" has to undo, so the button never leaves the person half
 * restored: someone can be off the business, off a branch, or both, and the row promises a
 * single action either way. The same plan decides whether the button is worth showing —
 * an empty plan means there is nothing to bring back.
 */
export const toReactivationPlan = (
  professional: ITeamRosterProfessional,
  branchId: string | null
): IReactivationPlan => {
  const scoped = branchId
    ? professional.branchAssignments.filter(
        assignment => assignment.branchId === branchId
      )
    : professional.branchAssignments

  return {
    restoreProfessional: !professional.isActive,
    /* One live assignment in the scope is enough: reactivating the rest would put the
     * person back in branches somebody took them out of on purpose. */
    assignments: scoped.some(assignment => assignment.isActive)
      ? []
      : scoped.filter(assignment => !assignment.isActive)
  }
}

export const canReactivate = (plan: IReactivationPlan): boolean =>
  plan.restoreProfessional || plan.assignments.length > 0
