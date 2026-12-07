import { Button, Input, Label, Textarea } from 'design-system-eduno'
import { useRef, useState } from 'react'
import { Controller } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'

import { DrawerLayerId, StackedDrawer } from '@/components'
import { WeeklyHoursField } from '@/components/WeeklyHoursField'
import type { IBranchProfessional } from '@/features/branches'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { forgetAuthenticatedImage } from '@/hooks/useAuthenticatedImage'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import {
  PROFESSIONAL_BIO_MAX_LENGTH,
  PROFESSIONAL_SPECIALTY_MAX_LENGTH,
  PROFESSIONALS_COPY
} from '../../constants'
import { useProfessionalForm } from '../../hooks/useProfessionalForm'
import {
  useDeleteProfessionalAvatar,
  useUploadProfessionalAvatar
} from '../../services/useProfessionalAvatar'
import { ProfessionalAvatar } from '../ProfessionalAvatar'

interface IProfessionalFormDrawerProps {
  professional?: IBranchProfessional | null
  branchId: string
  branchName?: string
  onClose: () => void
}

export const ProfessionalFormDrawer = ({
  professional,
  branchId,
  branchName = 'esta sucursal',
  onClose
}: IProfessionalFormDrawerProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const queryClient = useQueryClient()
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    professional?.avatarUrl ?? null
  )
  const [avatarForId, setAvatarForId] = useState(professional?.id)

  if (professional?.id !== avatarForId) {
    setAvatarForId(professional?.id)
    setAvatarUrl(professional?.avatarUrl ?? null)
  }

  const { form, submit, isPending, isEditing } = useProfessionalForm({
    professional,
    branchId,
    onSaved: overlay.close
  })

  const invalidateProfessionals = async () => {
    await queryClient.invalidateQueries({ queryKey: ['professionals'] })
  }

  const uploadAvatar = useUploadProfessionalAvatar({
    onSuccess: async updated => {
      // The path carries the version of the photo, so the one just replaced is dead weight.
      forgetAuthenticatedImage(queryClient, avatarUrl)
      setAvatarUrl(updated.avatarUrl)
      await invalidateProfessionals()
      addSuccessNotification(PROFESSIONALS_COPY.fields.photoUploaded)
    },
    onError: error => addErrorNotification(getApiError(error).message)
  })

  const deleteAvatar = useDeleteProfessionalAvatar({
    onSuccess: async () => {
      forgetAuthenticatedImage(queryClient, avatarUrl)
      setAvatarUrl(null)
      await invalidateProfessionals()
      addSuccessNotification(PROFESSIONALS_COPY.fields.photoRemoved)
    },
    onError: error => addErrorNotification(getApiError(error).message)
  })

  const photoBusy = uploadAvatar.isPending || deleteAvatar.isPending
  const displayName = form.watch('name') || professional?.name || '—'

  return (
    <StackedDrawer
      layerId={DrawerLayerId.ProfessionalForm}
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={
        isEditing
          ? PROFESSIONALS_COPY.editTitle
          : PROFESSIONALS_COPY.createTitle
      }
      description={
        isEditing
          ? PROFESSIONALS_COPY.editDescription(branchName)
          : PROFESSIONALS_COPY.createDescription(branchName)
      }
      size="2xl"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={overlay.close} disabled={isPending}>
            Volver
          </Button>
          <Button onClick={submit} isLoading={isPending} disabled={isPending}>
            {PROFESSIONALS_COPY.save}
          </Button>
        </div>
      }
    >
      <form
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
        className="flex flex-col gap-5"
      >
        {isEditing && professional ? (
          <div className="flex flex-col gap-3">
            <Label>{PROFESSIONALS_COPY.fields.photo}</Label>
            <div className="flex items-center gap-3">
              <ProfessionalAvatar
                name={displayName}
                avatarUrl={avatarUrl}
                className="size-14"
                fallbackClassName="text-sm"
              />
              <div className="flex flex-col gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={event => {
                    const file = event.target.files?.[0]
                    if (!file) return
                    uploadAvatar.mutate({ id: professional.id, file })
                    event.target.value = ''
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={photoBusy}
                  isLoading={uploadAvatar.isPending}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {avatarUrl
                    ? PROFESSIONALS_COPY.fields.photoChange
                    : PROFESSIONALS_COPY.fields.photoUpload}
                </Button>
                {avatarUrl ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={photoBusy}
                    isLoading={deleteAvatar.isPending}
                    onClick={() => deleteAvatar.mutate(professional.id)}
                  >
                    {PROFESSIONALS_COPY.fields.photoRemove}
                  </Button>
                ) : null}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {PROFESSIONALS_COPY.fields.photoHint}
            </p>
          </div>
        ) : null}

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
              id="professional-name"
              label={PROFESSIONALS_COPY.fields.name}
              {...field}
              disabled={isPending}
              placeholder="Camila Rojas"
              error={fieldState.error?.message}
              hasError={Boolean(fieldState.error)}
            />
          )}
        />

        <Controller
          control={form.control}
          name="specialty"
          rules={{
            maxLength: {
              value: PROFESSIONAL_SPECIALTY_MAX_LENGTH,
              message: MESSAGE_VALIDATION_ERRORS.tooLong(
                PROFESSIONAL_SPECIALTY_MAX_LENGTH
              )
            }
          }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-1.5">
              <Input
                id="professional-specialty"
                label={PROFESSIONALS_COPY.fields.specialty}
                {...field}
                disabled={isPending}
                placeholder={PROFESSIONALS_COPY.fields.specialtyPlaceholder}
                error={fieldState.error?.message}
                hasError={Boolean(fieldState.error)}
              />
              <p className="text-xs text-muted-foreground">
                {PROFESSIONALS_COPY.fields.specialtyHint}
              </p>
            </div>
          )}
        />

        <Controller
          control={form.control}
          name="bio"
          rules={{
            maxLength: {
              value: PROFESSIONAL_BIO_MAX_LENGTH,
              message: MESSAGE_VALIDATION_ERRORS.tooLong(
                PROFESSIONAL_BIO_MAX_LENGTH
              )
            }
          }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-1.5">
              <Textarea
                id="professional-bio"
                label={PROFESSIONALS_COPY.fields.bio}
                {...field}
                disabled={isPending}
                rows={4}
                placeholder={PROFESSIONALS_COPY.fields.bioPlaceholder}
                description={PROFESSIONALS_COPY.fields.bioHint}
                error={fieldState.error?.message}
                hasError={Boolean(fieldState.error)}
              />
              <p
                className="text-right text-xs tabular-nums text-muted-foreground"
                aria-live="polite"
              >
                {PROFESSIONALS_COPY.fields.bioCounter(field.value.length)}
              </p>
            </div>
          )}
        />

        <div className="flex flex-col gap-2">
          <Label>{PROFESSIONALS_COPY.fields.weeklyHours}</Label>
          <WeeklyHoursField
            control={form.control}
            name="weeklyHours"
            disabled={isPending}
          />
        </div>
      </form>
    </StackedDrawer>
  )
}
