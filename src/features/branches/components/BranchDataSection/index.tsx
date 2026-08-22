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

import { PhoneE164Field } from '@/components/PhoneE164Field'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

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
  phone: branch.phone ?? null,
  timezone: branch.timezone ?? '',
  isPrimary: branch.isPrimary
})

export const BranchDataSection = ({ branch }: IBranchDataSectionProps) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const { countryCode, isReady } = useBusinessCountry()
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
          ...(form.formState.dirtyFields.phone ? { phone: values.phone } : {}),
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
        noValidate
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
                message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
              }
            }}
            render={({ field, fieldState }) => (
              <Input
                id="branch-name"
                label={BRANCHES_COPY.fields.name}
                {...field}
                disabled={isPending}
                error={fieldState.error?.message}
                hasError={Boolean(fieldState.error)}
              />
            )}
          />

          <Controller
            control={form.control}
            name="slug"
            rules={{
              pattern: {
                value: PATTERNS.slug,
                message: MESSAGE_VALIDATION_ERRORS.invalidSlug
              }
            }}
            render={({ field, fieldState }) => (
              <Input
                id="branch-slug"
                label={BRANCHES_COPY.fields.slug}
                {...field}
                disabled={isPending}
                placeholder="centro"
                error={fieldState.error?.message}
                hasError={Boolean(fieldState.error)}
              />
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
            render={({ field }) => {
              const isPhoneBlocked = !isReady && !field.value

              return (
                <PhoneE164Field
                  id="branch-phone"
                  label={BRANCHES_COPY.fields.phone}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  defaultCountry={countryCode}
                  disabled={isPending || isPhoneBlocked}
                  countrySelectorDisabled={isPhoneBlocked}
                />
              )
            }}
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
