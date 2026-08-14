import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Switch
} from 'design-system-eduno'
import { Controller, useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { BRANCHES_COPY } from '../../constants'
import { useUpdateBranch } from '../../services'
import type { IBranch, IBranchDataFormValues } from '../../types'

interface IBranchDataSectionProps {
  branch: IBranch
}

const toFormValues = (branch: IBranch): IBranchDataFormValues => ({
  name: branch.name,
  slug: branch.slug,
  address: branch.address ?? '',
  mapsUrl: branch.mapsUrl ?? '',
  phone: branch.phone ?? '',
  timezone: branch.timezone ?? '',
  isPrimary: branch.isPrimary
})

export const BranchDataSection = ({ branch }: IBranchDataSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const updateMutation = useUpdateBranch()

  const form = useForm<IBranchDataFormValues>({
    defaultValues: toFormValues(branch),
    values: toFormValues(branch)
  })

  const submit = form.handleSubmit(async values => {
    try {
      await updateMutation.mutateAsync({
        id: branch.id,
        payload: {
          name: values.name.trim(),
          slug: values.slug.trim() || undefined,
          address: values.address.trim() || null,
          mapsUrl: values.mapsUrl.trim() || null,
          phone: values.phone.trim() || null,
          timezone: values.timezone.trim() || null,
          isPrimary: values.isPrimary
        }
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
          {BRANCHES_COPY.sections.data.title}
        </CardTitle>
        <CardDescription>
          {BRANCHES_COPY.sections.data.description}
        </CardDescription>
      </CardHeader>

      <form
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
      >
        <CardContent className="flex flex-col gap-4">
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
                <Label htmlFor="branch-name">{BRANCHES_COPY.fields.name}</Label>
                <Input id="branch-name" {...field} disabled={isPending} />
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
                <Label htmlFor="branch-slug">{BRANCHES_COPY.fields.slug}</Label>
                <Input
                  id="branch-slug"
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
                <Label htmlFor="branch-address">
                  {BRANCHES_COPY.fields.address}
                </Label>
                <Input id="branch-address" {...field} disabled={isPending} />
              </div>
            )}
          />

          <Controller
            control={form.control}
            name="mapsUrl"
            render={({ field }) => (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="branch-maps-url">
                  {BRANCHES_COPY.fields.mapsUrl}
                </Label>
                <Input
                  id="branch-maps-url"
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
                <Label htmlFor="branch-phone">{BRANCHES_COPY.fields.phone}</Label>
                <Input
                  id="branch-phone"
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
                <Label htmlFor="branch-timezone">
                  {BRANCHES_COPY.fields.timezone}
                </Label>
                <Input
                  id="branch-timezone"
                  {...field}
                  disabled={isPending}
                  placeholder="America/La_Paz"
                />
              </div>
            )}
          />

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

        <CardFooter className="justify-end">
          <Button type="submit" isLoading={isPending} disabled={isPending}>
            {BRANCHES_COPY.save}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
