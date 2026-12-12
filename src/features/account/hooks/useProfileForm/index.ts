import { useForm } from 'react-hook-form'

import type { IUser } from '@/features/auth/types'
import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { ACCOUNT_COPY } from '../../constants'
import { useUpdateOwnProfile } from '../../services'
import type { IProfileFormValues, IUpdateOwnProfilePayload } from '../../types'

export const useProfileForm = (user: IUser) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const mutation = useUpdateOwnProfile()

  const form = useForm<IProfileFormValues>({
    values: { name: user.name, phone: user.phone ?? null }
  })

  const submit = form.handleSubmit(async values => {
    const { dirtyFields } = form.formState
    const payload: IUpdateOwnProfilePayload = {}

    if (dirtyFields.name) payload.name = values.name.trim()
    if (dirtyFields.phone) payload.phone = values.phone

    try {
      await mutation.mutateAsync(payload)
      addSuccessNotification(ACCOUNT_COPY.profile.saved)
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  return {
    form,
    submit,
    isPending: mutation.isPending,
    isDirty: form.formState.isDirty
  }
}
