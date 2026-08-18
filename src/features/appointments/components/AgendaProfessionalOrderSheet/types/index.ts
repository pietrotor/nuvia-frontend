import type { IBranchProfessional } from '@/features/branches'

export interface IAgendaProfessionalOrderSheetProps {
  professionals: IBranchProfessional[]
  onReorder: (activeId: string, overId: string) => void
}
