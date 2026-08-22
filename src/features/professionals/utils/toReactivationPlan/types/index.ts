import type { IProfessionalBranchAssignment } from '../../../types'

export interface IReactivationPlan {
  /** The catalogue flag: nothing else counts while the person is off the business. */
  restoreProfessional: boolean
  /** Assignments that have to come back for the person to be bookable in this scope. */
  assignments: IProfessionalBranchAssignment[]
}
