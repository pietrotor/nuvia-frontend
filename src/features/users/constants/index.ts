import { UserRoleEnum } from '@/features/auth/types'

import type { TTenantUserRole } from '../types'

export const USER_ROLE_LABELS: Record<TTenantUserRole, string> = {
  [UserRoleEnum.OWNER]: 'Dueña',
  [UserRoleEnum.STAFF]: 'Personal'
}

export const USER_ROLE_OPTIONS = (
  Object.entries(USER_ROLE_LABELS) as Array<[TTenantUserRole, string]>
).map(([value, label]) => ({ value, label }))

export const USERS_COPY = {
  title: 'Usuarios',
  description: 'Quién puede entrar al panel y con qué permisos.',
  add: 'Agregar usuario',
  edit: 'Editar rol',
  createTitle: 'Nuevo usuario',
  editTitle: 'Cambiar rol',
  createDescription: 'Nombre, correo y contraseña para el acceso al panel.',
  editDescription: 'Solo podés cambiar el rol. El correo y la contraseña no se editan acá.',
  save: 'Guardar',
  created: 'Agregamos el usuario.',
  updated: 'Guardamos el rol.',
  deactivated: 'Desactivamos el usuario.',
  deactivate: 'Desactivar',
  deactivateQuestion: (name: string) =>
    `¿Desactivar a «${name}»? Ya no va a poder entrar al panel.`,
  deactivateConfirm: 'Sí, desactivar',
  cannotDeactivateSelf: 'No podés desactivar tu propio usuario.',
  emptyTitle: 'Todavía no hay usuarios',
  emptyDescription: 'Agregá a quien necesita entrar al panel.',
  searchLabel: 'Buscar por nombre o correo',
  loadError: 'No pudimos cargar los usuarios.',
  retry: 'Reintentar',
  columns: {
    name: 'Nombre',
    email: 'Correo',
    phone: 'Teléfono',
    role: 'Rol',
    status: 'Estado',
    actions: 'Acciones'
  },
  actionsMenu: 'Acciones del usuario',
  noPhone: '—',
  fields: {
    name: 'Nombre',
    email: 'Correo',
    password: 'Contraseña',
    phone: 'Teléfono (opcional)',
    role: 'Rol'
  }
}
