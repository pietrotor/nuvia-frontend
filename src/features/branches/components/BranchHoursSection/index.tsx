import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Label
} from 'design-system-eduno'
import { useForm } from 'react-hook-form'

import { WeeklyHoursField } from '@/components/WeeklyHoursField'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { BRANCHES_COPY } from '../../constants'
import { useUpdateBranch } from '../../services'
import type { IBranch, IBranchHoursFormValues } from '../../types'

interface IBranchHoursSectionProps {
  branch: IBranch
}

const toFormValues = (branch: IBranch): IBranchHoursFormValues => ({
  weeklyHours: branch.weeklyHours
})

export const BranchHoursSection = ({ branch }: IBranchHoursSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBranch()

  const form = useForm<IBranchHoursFormValues>({
    defaultValues: toFormValues(branch),
    values: toFormValues(branch)
  })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        id: branch.id,
        payload: { weeklyHours: values.weeklyHours }
      })
      addSuccessNotification(BRANCHES_COPY.updated)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const isPending = updateMutation.isPending

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          {BRANCHES_COPY.sections.hours.title}
        </CardTitle>
        <CardDescription>
          {BRANCHES_COPY.sections.hours.description}
        </CardDescription>
      </CardHeader>

      <form
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
      >
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label>{BRANCHES_COPY.fields.weeklyHours}</Label>
            <WeeklyHoursField
              control={form.control}
              name="weeklyHours"
              disabled={isPending}
            />
          </div>
        </CardContent>

        <CardFooter className="justify-end">
          <Button type="submit" isLoading={isPending} disabled={isPending}>
            {BRANCHES_COPY.save}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
