import { useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { SERVICES_COPY } from '../../constants'
import { useCreateService, useUpdateService } from '../../services'
import type {
  ICreateServicePayload,
  IService,
  IServiceFormValues
} from '../../types'

const toFormValues = (service?: IService | null): IServiceFormValues => {
  if (!service) {
    return {
      name: '',
      description: '',
      keywordsText: '',
      durationMinutes: 60,
      price: '',
      requiresDeposit: false,
      depositMode: 'amount',
      depositAmount: '',
      depositPercent: '',
      clientChoosesProfessional: true,
      professionalIds: [],
      isActive: true
    }
  }

  return {
    name: service.name,
    description: service.description ?? '',
    keywordsText: (service.keywords ?? []).join(', '),
    durationMinutes: service.durationMinutes,
    price: service.price.amount,
    requiresDeposit: service.requiresDeposit,
    depositMode: service.depositPercent != null ? 'percent' : 'amount',
    depositAmount: service.depositAmount?.amount ?? '',
    depositPercent:
      service.depositPercent != null ? String(service.depositPercent) : '',
    clientChoosesProfessional: service.clientChoosesProfessional,
    professionalIds: service.professionalIds,
    isActive: service.isActive
  }
}

const parseKeywords = (text: string): string[] =>
  [
    ...new Set(
      text
        .split(',')
        .map(part => part.trim())
        .filter(part => part.length > 0)
    )
  ]

const toPayload = (values: IServiceFormValues): ICreateServicePayload => {
  const payload: ICreateServicePayload = {
    name: values.name.trim(),
    description: values.description.trim() || null,
    keywords: parseKeywords(values.keywordsText),
    durationMinutes: Number(values.durationMinutes),
    price: values.price.trim(),
    requiresDeposit: values.requiresDeposit,
    clientChoosesProfessional: values.clientChoosesProfessional,
    professionalIds: values.professionalIds,
    isActive: values.isActive
  }

  if (values.requiresDeposit) {
    if (values.depositMode === 'amount') {
      payload.depositAmount = values.depositAmount.trim() || null
      payload.depositPercent = null
    } else {
      payload.depositPercent = Number(values.depositPercent) || null
      payload.depositAmount = null
    }
  } else {
    payload.depositAmount = null
    payload.depositPercent = null
  }

  return payload
}

interface IUseServiceFormOptions {
  service?: IService | null
  onSaved: () => void
}

export const useServiceForm = ({ service, onSaved }: IUseServiceFormOptions) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const createMutation = useCreateService()
  const updateMutation = useUpdateService()

  const form = useForm<IServiceFormValues>({
    defaultValues: toFormValues(service),
    values: toFormValues(service)
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const submit = form.handleSubmit(async values => {
    if (values.professionalIds.length === 0) {
      form.setError('professionalIds', {
        message: MESSAGE_VALIDATION_ERRORS.required
      })
      return
    }

    const payload = toPayload(values)

    try {
      if (service) {
        await updateMutation.mutateAsync({ id: service.id, payload })
        addSuccessNotification(SERVICES_COPY.updated)
      } else {
        await createMutation.mutateAsync(payload)
        addSuccessNotification(SERVICES_COPY.created)
      }
      onSaved()
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  return { form, submit, isPending, isEditing: Boolean(service) }
}
