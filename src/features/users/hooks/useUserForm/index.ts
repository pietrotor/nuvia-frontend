import { UserRoleEnum } from '@/features/auth/types'
import { useForm } from 'react-hook-form'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import { USERS_COPY } from '../../constants'
import {
  useCreateUser,
  useUpdateUserContact,
  useUpdateUserRole
} from '../../services'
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
  phone: null,
  role: UserRoleEnum.STAFF
}

const toCreateValues = (user?: ITenantUser | null): IUserFormValues => {
  if (!user) return DEFAULT_CREATE_VALUES

  return {
    name: user.name,
    email: user.email,
    password: '',
    phone: user.phone ?? null,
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

  if (values.phone) payload.phone = values.phone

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
  const updateContactMutation = useUpdateUserContact()

  const isEditing = Boolean(user)

  const createForm = useForm<IUserFormValues>({
    defaultValues: toCreateValues(user),
    values: isEditing ? undefined : toCreateValues(user)
  })

  const editForm = useForm<IUserFormValues>({
    defaultValues: toCreateValues(user),
    values: isEditing ? toCreateValues(user) : undefined
  })

  const roleForm = useForm<IUserRoleFormValues>({
    defaultValues: toRoleValues(user),
    values: isEditing ? toRoleValues(user) : undefined
  })

  const isPending =
    createMutation.isPending ||
    updateRoleMutation.isPending ||
    updateContactMutation.isPending

  const submitCreate = createForm.handleSubmit(async values => {
    try {
      await createMutation.mutateAsync(toCreatePayload(values))
      addSuccessNotification(USERS_COPY.created)
      onSaved()
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const submitEdit = editForm.handleSubmit(async values => {
    if (!user) return
    if (!(await roleForm.trigger())) return

    try {
      const tasks: Promise<unknown>[] = []

      if (roleForm.formState.dirtyFields.role) {
        tasks.push(
          updateRoleMutation.mutateAsync({
            id: user.id,
            payload: { role: roleForm.getValues('role') }
          })
        )
      }

      if (editForm.formState.dirtyFields.phone) {
        tasks.push(
          updateContactMutation.mutateAsync({
            id: user.id,
            payload: { phone: values.phone }
          })
        )
      }

      if (tasks.length === 0) {
        onSaved()
        return
      }

      await Promise.all(tasks)
      addSuccessNotification(USERS_COPY.updated)
      onSaved()
    } catch (error) {
      addErrorNotification(getApiError(error).message)
    }
  })

  const submit = isEditing ? submitEdit : submitCreate

  return {
    createForm,
    editForm,
    roleForm,
    submit,
    isPending,
    isEditing
  }
}
