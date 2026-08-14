import {
  Button,
  Card,
  CardContent,
  CardFooter,
  Input,
  Label,
  Switch
} from 'design-system-eduno'
import { Controller, useForm } from 'react-hook-form'

import { PageHeader } from '@/components/PageHeader'
import { WeeklyHoursField } from '@/components/WeeklyHoursField'
import { DEFAULT_WEEKLY_HOURS } from '@/components/WeeklyHoursField/defaults'
import { useNotifications } from '@/hooks/useNotifications'
import { routerManager } from '@/routes'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { BRANCHES_COPY } from '../../constants'
import { useCreateBranch } from '../../services'
import type { IBranchFormValues } from '../../types'

const defaultValues: IBranchFormValues = {
  name: '',
  slug: '',
  address: '',
  mapsUrl: '',
  phone: '',
  weeklyHours: DEFAULT_WEEKLY_HOURS,
  timezone: '',
  isPrimary: false
}

export const BranchNewPage = () => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const createMutation = useCreateBranch()

  const form = useForm<IBranchFormValues>({ defaultValues })

  const submit = form.handleSubmit(async values => {
    try {
      const branch = await createMutation.mutateAsync({
        name: values.name.trim(),
        slug: values.slug.trim() || undefined,
        address: values.address.trim() || null,
        mapsUrl: values.mapsUrl.trim() || null,
        phone: values.phone.trim() || null,
        weeklyHours: values.weeklyHours,
        timezone: values.timezone.trim() || null,
        isPrimary: values.isPrimary
      })
      addSuccessNotification(BRANCHES_COPY.created)
      routerManager.to({
        name: AppRoutesEnum.BRANCH_DETAIL,
        params: { branchId: branch.id }
      })
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const isPending = createMutation.isPending

  return (
    <div className="flex flex-col gap-4 p-4 md:p-0">
      <PageHeader
        title={BRANCHES_COPY.createTitle}
        description={BRANCHES_COPY.createDescription}
      />

      <Card>
        <form
          onSubmit={event => {
            event.preventDefault()
            void submit()
          }}
        >
          <CardContent className="flex flex-col gap-4 pt-6">
            <Controller
              control={form.control}
              name="name"
              rules={{
                required: MESSAGE_VALIDATION_ERRORS.required,
                minLength: {
                  value: 2,
                  message: MESSAGE_VALIDATION_ERRORS.required
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-branch-name">
                    {BRANCHES_COPY.fields.name}
                  </Label>
                  <Input
                    id="new-branch-name"
                    {...field}
                    disabled={isPending}
                    placeholder="Sucursal Centro"
                  />
                  {fieldState.error?.message ? (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="slug"
              rules={{
                pattern: {
                  value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                  message: MESSAGE_VALIDATION_ERRORS.invalidField
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-branch-slug">
                    {BRANCHES_COPY.fields.slug}
                  </Label>
                  <Input
                    id="new-branch-slug"
                    {...field}
                    disabled={isPending}
                    placeholder="centro"
                  />
                  {fieldState.error?.message ? (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="address"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-branch-address">
                    {BRANCHES_COPY.fields.address}
                  </Label>
                  <Input id="new-branch-address" {...field} disabled={isPending} />
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="mapsUrl"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-branch-maps-url">
                    {BRANCHES_COPY.fields.mapsUrl}
                  </Label>
                  <Input
                    id="new-branch-maps-url"
                    {...field}
                    disabled={isPending}
                    placeholder="https://maps.google.com/..."
                  />
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="phone"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-branch-phone">
                    {BRANCHES_COPY.fields.phone}
                  </Label>
                  <Input
                    id="new-branch-phone"
                    {...field}
                    disabled={isPending}
                    placeholder="+59170000000"
                  />
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="timezone"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="new-branch-timezone">
                    {BRANCHES_COPY.fields.timezone}
                  </Label>
                  <Input
                    id="new-branch-timezone"
                    {...field}
                    disabled={isPending}
                    placeholder="America/La_Paz"
                  />
                </div>
              )}
            />

            <div className="flex flex-col gap-2">
              <Label>{BRANCHES_COPY.fields.weeklyHours}</Label>
              <WeeklyHoursField
                control={form.control}
                name="weeklyHours"
                disabled={isPending}
              />
            </div>

            <Controller
              control={form.control}
              name="isPrimary"
              render={({ field }) => (
                <div className="flex items-center justify-between gap-3">
                  <Label>{BRANCHES_COPY.fields.isPrimary}</Label>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={isPending}
                  />
                </div>
              )}
            />
          </CardContent>

          <CardFooter className="justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => routerManager.to({ name: AppRoutesEnum.BRANCHES })}
            >
              {BRANCHES_COPY.backToList}
            </Button>
            <Button type="submit" isLoading={isPending} disabled={isPending}>
              {BRANCHES_COPY.save}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
