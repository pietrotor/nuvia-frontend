import type { IBranchProfessional } from '@/features/branches'

export interface IProfessionalDrawerTarget {
  professional: IBranchProfessional | null
  branchId: string
  branchName: string
}
