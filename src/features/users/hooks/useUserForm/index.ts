import { UserRoleEnum } from '@/features/auth/types'
import { useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { USERS_COPY } from '../../constants'
import { useCreateUser, useUpdateUserRole } from '../../services'
import type {
  ICreateUserPayload,
  ITenantUser,
  IUserFormValues,
  IUserRoleFormValues,
  TTenantUserRole
} from '../../types'

const DEFAULT_CREATE_VALUES: IUserFormValues = {
  name: '',
  email: '',
  password: '',
  phone: '',
  role: UserRoleEnum.STAFF
}

const toCreateValues = (user?: ITenantUser | null): IUserFormValues => {
  if (!user) return DEFAULT_CREATE_VALUES

  return {
    name: user.name,
    email: user.email,
    password: '',
    phone: user.phone ?? '',
    role: user.role as TTenantUserRole
  }
}

const toRoleValues = (user?: ITenantUser | null): IUserRoleFormValues => ({
  role: (user?.role ?? UserRoleEnum.STAFF) as TTenantUserRole
})

const toCreatePayload = (values: IUserFormValues): ICreateUserPayload => {
  const payload: ICreateUserPayload = {
    name: values.name.trim(),
    email: values.email.trim(),
    password: values.password,
    role: values.role
  }

  const phone = values.phone.trim()
  if (phone) payload.phone = phone

  return payload
}

interface IUseUserFormOptions {
  user?: ITenantUser | null
  onSaved: () => void
}

export const useUserForm = ({ user, onSaved }: IUseUserFormOptions) => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const createMutation = useCreateUser()
  const updateRoleMutation = useUpdateUserRole()

  const isEditing = Boolean(user)

  const createForm = useForm<IUserFormValues>({
    defaultValues: toCreateValues(user),
    values: isEditing ? undefined : toCreateValues(user)
  })

  const roleForm = useForm<IUserRoleFormValues>({
    defaultValues: toRoleValues(user),
    values: isEditing ? toRoleValues(user) : undefined
  })

  const isPending = createMutation.isPending || updateRoleMutation.isPending

  const submitCreate = createForm.handleSubmit(async values => {
    try {
      await createMutation.mutateAsync(toCreatePayload(values))
      addSuccessNotification(USERS_COPY.created)
      onSaved()
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const submitRole = roleForm.handleSubmit(async values => {
    if (!user) return

    try {
      await updateRoleMutation.mutateAsync({
        id: user.id,
        payload: { role: values.role }
      })
      addSuccessNotification(USERS_COPY.updated)
      onSaved()
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const submit = isEditing ? submitRole : submitCreate

  return {
    createForm,
    roleForm,
    submit,
    isPending,
    isEditing
  }
}
