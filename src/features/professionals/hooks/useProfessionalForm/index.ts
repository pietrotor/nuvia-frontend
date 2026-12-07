import { useForm } from 'react-hook-form'

import { DEFAULT_WEEKLY_HOURS } from '@/components/WeeklyHoursField/defaults'
import { useAssignProfessionalToBranch } from '@/features/branches'
import type { IBranchProfessional } from '@/features/branches'
import { useNotifications } from '@/hooks/useNotifications'
import { WEEKDAYS, type TWeeklyHours } from '@/types/schedule.types'
import { getApiError } from '@/utils/getApiError'

import { PROFESSIONALS_COPY } from '../../constants'
import { useCreateProfessional, useUpdateProfessional } from '../../services'
import type { IProfessionalFormValues } from '../../types'

const areWeeklyHoursEqual = (left: TWeeklyHours, right: TWeeklyHours): boolean =>
  WEEKDAYS.every(day => {
    const a = left[day]
    const b = right[day]

    if (a === null && b === null) return true
    if (a === null || b === null) return false

    return a.start === b.start && a.end === b.end
  })

const toFormValues = (
  professional?: IBranchProfessional | null
): IProfessionalFormValues => {
  if (!professional) {
    return {
      name: '',
      specialty: '',
      bio: '',
      weeklyHours: DEFAULT_WEEKLY_HOURS,
      isActive: true
    }
  }

  return {
    name: professional.name,
    specialty: professional.specialty ?? '',
    bio: professional.bio ?? '',
    weeklyHours: professional.weeklyHours,
    isActive: professional.isActive
  }
}

interface IUseProfessionalFormOptions {
  professional?: IBranchProfessional | null
  branchId: string
  onSaved: () => void
}

export const useProfessionalForm = ({
  professional,
  branchId,
  onSaved
}: IUseProfessionalFormOptions) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const createMutation = useCreateProfessional()
  const updateMutation = useUpdateProfessional()
  const assignMutation = useAssignProfessionalToBranch()

  const form = useForm<IProfessionalFormValues>({
    defaultValues: toFormValues(professional),
    values: toFormValues(professional)
  })

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending ||
    assignMutation.isPending

  const submit = form.handleSubmit(async values => {
    try {
      if (professional) {
        await updateMutation.mutateAsync({
          id: professional.id,
          payload: {
            name: values.name.trim(),
            specialty: values.specialty.trim() || null,
            bio: values.bio.trim() || null,
            isActive: values.isActive
          }
        })

        if (
          !areWeeklyHoursEqual(values.weeklyHours, professional.weeklyHours)
        ) {
          await assignMutation.mutateAsync({
            branchId,
            professionalId: professional.id,
            payload: { weeklyHours: values.weeklyHours }
          })
        }

        addSuccessNotification(PROFESSIONALS_COPY.updated)
      } else {
        const created = await createMutation.mutateAsync({
          name: values.name.trim(),
          specialty: values.specialty.trim() || null,
          bio: values.bio.trim() || null,
          weeklyHours: values.weeklyHours
        })

        // Create assigns hours to the primary branch; when the panel is on another
        // location, also attach the professional there so they show up in the list.
        await assignMutation.mutateAsync({
          branchId,
          professionalId: created.id,
          payload: { weeklyHours: values.weeklyHours }
        })

        addSuccessNotification(PROFESSIONALS_COPY.created)
      }

      onSaved()
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  return { form, submit, isPending, isEditing: Boolean(professional) }
}
