import { useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { CLIENTS_COPY } from '../../constants'
import { useClient, useCreateClient, useUpdateClient } from '../../services'
import type { IClient, IClientFormValues } from '../../types'

const toFormValues = (client?: IClient | null): IClientFormValues => ({
  name: client?.name ?? '',
  phoneE164: client?.phoneE164 ?? null,
  email: client?.email ?? '',
  birthDate: client?.birthDate ?? '',
  identificationType: client?.identificationType ?? '',
  identificationNumber: client?.identificationNumber ?? '',
  address: client?.address ?? '',
  notes: client?.notes ?? ''
})

interface IUseClientFormOptions {
  clientId?: string | null
  onSaved: () => void
}

export const useClientForm = ({ clientId, onSaved }: IUseClientFormOptions) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const isEditing = Boolean(clientId)

  const clientQuery = useClient({
    id: clientId,
    enabled: isEditing
  })

  const createMutation = useCreateClient()
  const updateMutation = useUpdateClient()

  const form = useForm<IClientFormValues>({
    defaultValues: toFormValues(),
    values: toFormValues(isEditing ? clientQuery.data : null)
  })

  const isSaving = createMutation.isPending || updateMutation.isPending
  const isPending = isSaving || (isEditing && clientQuery.isLoading)
  const hasClientLoadError = isEditing && Boolean(clientQuery.error)

  const submit = form.handleSubmit(async values => {
    const payload = {
      name: values.name.trim(),
      ...(form.formState.dirtyFields.phoneE164 || !isEditing
        ? { phoneE164: values.phoneE164 }
        : {}),
      email: values.email.trim() || null,
      birthDate: values.birthDate || null,
      identificationType: values.identificationType || null,
      identificationNumber: values.identificationNumber.trim() || null,
      address: values.address.trim() || null,
      notes: values.notes.trim() || null
    }

    try {
      if (clientId) {
        await updateMutation.mutateAsync({ id: clientId, payload })
        addSuccessNotification(CLIENTS_COPY.updated)
      } else {
        await createMutation.mutateAsync(payload)
        addSuccessNotification(CLIENTS_COPY.created)
      }
      onSaved()
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  return {
    form,
    submit,
    isPending,
    isSaving,
    isEditing,
    isLoadingClient: clientQuery.isLoading,
    hasClientLoadError,
    retryClient: clientQuery.refetch
  }
}
