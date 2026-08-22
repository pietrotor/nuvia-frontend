import { Button, Label, Switch } from 'design-system-eduno'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { WeeklyHoursField } from '@/components/WeeklyHoursField'
import { DEFAULT_WEEKLY_HOURS } from '@/components/WeeklyHoursField/defaults'
import type { IBranchProfessionalServiceWindow } from '@/features/branches'
import {
  useRemoveProfessionalServiceWindow,
  useUpsertProfessionalServiceWindow
} from '@/features/branches'
import type { IService } from '@/features/services'
import { useNotifications } from '@/hooks/useNotifications'
import type { TWeeklyHours } from '@/types/schedule.types'
import { getApiError } from '@/utils/getApiError'

import { PROFESSIONALS_COPY } from '../../constants'

interface IServiceWindowFormValues {
  weeklyHours: TWeeklyHours
}

interface IServiceWindowRowProps {
  branchId: string
  professionalId: string
  service: IService
  window: IBranchProfessionalServiceWindow | null
  baselineHours: TWeeklyHours
}

export const ServiceWindowRow = ({
  branchId,
  professionalId,
  service,
  window,
  baselineHours
}: IServiceWindowRowProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const upsertMutation = useUpsertProfessionalServiceWindow()
  const removeMutation = useRemoveProfessionalServiceWindow()
  const savedCustom = Boolean(window?.isActive)
  const [draftCustom, setDraftCustom] = useState(false)
  const showEditor = savedCustom || draftCustom

  const form = useForm<IServiceWindowFormValues>({
    defaultValues: {
      weeklyHours: window?.weeklyHours ?? baselineHours ?? DEFAULT_WEEKLY_HOURS
    }
  })

  const isPending = upsertMutation.isPending || removeMutation.isPending

  const toggleCustom = async (enabled: boolean) => {
    if (!enabled) {
      setDraftCustom(false)
      if (!savedCustom) return
      try {
        await removeMutation.mutateAsync({
          branchId,
          professionalId,
          serviceId: service.id
        })
        addSuccessNotification(PROFESSIONALS_COPY.detail.serviceWindowRemoved)
      } catch (error) {
        setDraftCustom(true)
        addErrorNotification(getApiError(error).message)
      }
      return
    }

    setDraftCustom(true)
    form.reset({
      weeklyHours: window?.weeklyHours ?? baselineHours ?? DEFAULT_WEEKLY_HOURS
    })
  }

  const save = form.handleSubmit(async values => {
    try {
      await upsertMutation.mutateAsync({
        branchId,
        professionalId,
        serviceId: service.id,
        payload: { weeklyHours: values.weeklyHours, isActive: true }
      })
      setDraftCustom(false)
      addSuccessNotification(PROFESSIONALS_COPY.detail.serviceWindowSaved)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  return (
    <li className="flex flex-col gap-3 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">
            {service.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {showEditor
              ? PROFESSIONALS_COPY.detail.serviceWindowCustom
              : PROFESSIONALS_COPY.detail.serviceWindowInherit}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Label
            htmlFor={`service-window-${service.id}`}
            className="text-xs text-muted-foreground"
          >
            {PROFESSIONALS_COPY.detail.serviceWindowCustom}
          </Label>
          <Switch
            id={`service-window-${service.id}`}
            checked={showEditor}
            disabled={isPending}
            onCheckedChange={checked => {
              void toggleCustom(checked)
            }}
          />
        </div>
      </div>

      {showEditor ? (
        <div className="flex flex-col gap-3">
          <WeeklyHoursField
            control={form.control}
            name="weeklyHours"
            disabled={isPending}
          />
          <div>
            <Button
              size="sm"
              disabled={isPending || (savedCustom && !form.formState.isDirty)}
              isLoading={isPending}
              onClick={() => {
                void save()
              }}
            >
              {PROFESSIONALS_COPY.detail.serviceWindowSave}
            </Button>
          </div>
        </div>
      ) : null}
    </li>
  )
}
