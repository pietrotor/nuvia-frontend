import { useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { ACCOUNT_COPY } from '../../constants'
import { useChangeOwnPassword } from '../../services'
import type { IPasswordFormValues } from '../../types'

import {
  CURRENT_PASSWORD_INCORRECT_CODE,
  EMPTY_PASSWORD_VALUES
} from './constants'
import type { IUsePasswordFormOptions } from './types'

export const usePasswordForm = ({ onSaved }: IUsePasswordFormOptions) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const mutation = useChangeOwnPassword()

  const form = useForm<IPasswordFormValues>({
    defaultValues: EMPTY_PASSWORD_VALUES,
    mode: 'onChange'
  })

  const submit = form.handleSubmit(async values => {
    try {
      await mutation.mutateAsync({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword
      })
      form.reset(EMPTY_PASSWORD_VALUES)
      addSuccessNotification(ACCOUNT_COPY.access.saved)
      onSaved()
    } catch (error) {
      const { code, message } = getApiError(error)

      // Pinned to the field that caused it, where the eye already is.
      if (code === CURRENT_PASSWORD_INCORRECT_CODE) {
        form.setError('currentPassword', { message }, { shouldFocus: true })
        return
      }

      addErrorNotification(message)
    }
  })

  return {
    form,
    submit,
    isPending: mutation.isPending
  }
}
