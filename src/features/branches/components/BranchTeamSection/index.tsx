import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Label,
  Selector,
  Skeleton
} from 'design-system-eduno'
import { useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { StatusBadge } from '@/components/StatusBadge'
import { WeeklyHoursField } from '@/components/WeeklyHoursField'
import { DEFAULT_WEEKLY_HOURS } from '@/components/WeeklyHoursField/defaults'
import { useProfessionals } from '@/features/professionals'
import { useNotifications } from '@/hooks/useNotifications'
import { formatWeeklyHours } from '@/utils/formatWeeklyHours'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { BRANCHES_COPY } from '../../constants'
import { useBranchProfessionals } from '../../hooks/useBranchProfessionals'
import {
  useAssignProfessionalToBranch,
  useRemoveProfessionalFromBranch
} from '../../services'
import type { IAssignProfessionalFormValues, IBranchProfessional } from '../../types'

interface IBranchTeamSectionProps {
  branchId: string
}

export const BranchTeamSection = ({ branchId }: IBranchTeamSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const team = useBranchProfessionals({ branchId })
  const professionalsQuery = useProfessionals()
  const assignMutation = useAssignProfessionalToBranch()
  const removeMutation = useRemoveProfessionalFromBranch()

  const [professionalToRemove, setProfessionalToRemove] =
    useState<IBranchProfessional | null>(null)

  const form = useForm<IAssignProfessionalFormValues>({
    defaultValues: {
      professionalId: '',
      weeklyHours: DEFAULT_WEEKLY_HOURS
    }
  })

  const availableProfessionals = useMemo(() => {
    const assignedIds = new Set(team.professionals.map(item => item.id))

    return (professionalsQuery.data ?? []).filter(
      professional =>
        professional.isActive && !assignedIds.has(professional.id)
    )
  }, [professionalsQuery.data, team.professionals])

  const professionalOptions = useMemo(
    () =>
      availableProfessionals.map(professional => ({
        value: professional.id,
        label: professional.name
      })),
    [availableProfessionals]
  )

  const assign = form.handleSubmit(async values => {
    try {
      await assignMutation.mutateAsync({
        branchId,
        professionalId: values.professionalId,
        payload: { weeklyHours: values.weeklyHours }
      })
      addSuccessNotification(BRANCHES_COPY.team.assigned)
      form.reset({
        professionalId: '',
        weeklyHours: DEFAULT_WEEKLY_HOURS
      })
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const remove = async () => {
    if (!professionalToRemove) return

    try {
      await removeMutation.mutateAsync({
        branchId,
        professionalId: professionalToRemove.id
      })
      addSuccessNotification(BRANCHES_COPY.team.removed)
      setProfessionalToRemove(null)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  }

  const isAssignPending = assignMutation.isPending

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{BRANCHES_COPY.team.title}</CardTitle>
          <CardDescription>{BRANCHES_COPY.team.description}</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          {team.isLoading ? (
            <div className="flex flex-col gap-3">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : team.professionals.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {BRANCHES_COPY.team.empty}
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {team.professionals.map(professional => (
                <li
                  key={professional.id}
                  className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {professional.name}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {formatWeeklyHours(professional.weeklyHours)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <StatusBadge isActive={professional.isActive} />
                    {professional.isActive ? (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setProfessionalToRemove(professional)}
                      >
                        {BRANCHES_COPY.team.remove}
                      </Button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {availableProfessionals.length > 0 ? (
            <form
              onSubmit={event => {
                event.preventDefault()
                void assign()
              }}
              className="flex flex-col gap-4 border-t border-border pt-6"
            >
              <p className="text-sm font-medium">{BRANCHES_COPY.team.assign}</p>

              <Controller
                control={form.control}
                name="professionalId"
                rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
                render={({ field, fieldState }) => (
                  <Selector
                    label={BRANCHES_COPY.fields.professional}
                    options={professionalOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isAssignPending}
                    hasError={Boolean(fieldState.error)}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <div className="flex flex-col gap-2">
                <Label>{BRANCHES_COPY.fields.weeklyHours}</Label>
                <WeeklyHoursField
                  control={form.control}
                  name="weeklyHours"
                  disabled={isAssignPending}
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  isLoading={isAssignPending}
                  disabled={isAssignPending}
                >
                  {BRANCHES_COPY.team.assign}
                </Button>
              </div>
            </form>
          ) : null}
        </CardContent>
      </Card>

      <ConfirmDialog
        isOpen={Boolean(professionalToRemove)}
        question={
          professionalToRemove
            ? BRANCHES_COPY.team.removeQuestion(professionalToRemove.name)
            : ''
        }
        confirmLabel={BRANCHES_COPY.team.removeConfirm}
        variant="destructive"
        isPending={removeMutation.isPending}
        onConfirm={() => void remove()}
        onClose={() => setProfessionalToRemove(null)}
      />
    </>
  )
}
