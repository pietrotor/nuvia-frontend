import { UserRoleEnum } from '@/features/auth/types'

export const NAME_MIN_LENGTH = 2

export const ACCOUNT_ROLE_LABELS: Record<UserRoleEnum, string> = {
  [UserRoleEnum.OWNER]: 'Dueña',
  [UserRoleEnum.STAFF]: 'Personal',
  [UserRoleEnum.SUPERADMIN]: 'Soporte Nuvi'
}

export const ACCOUNT_COPY = {
  logout: 'Cerrar sesión',
  profile: {
    title: 'Datos personales',
    description: 'Cómo te ve el resto del equipo en el panel.',
    name: 'Nombre',
    phone: 'Teléfono',
    clean: 'Todo guardado',
    dirty: 'Tenés cambios sin guardar',
    discard: 'Descartar',
    save: 'Guardar',
    saved: 'Guardamos tus datos.'
  },
  access: {
    title: 'Acceso al panel',
    description: 'Con qué entrás al panel desde cualquier dispositivo.',
    emailHint: 'Tu usuario para entrar. No se cambia desde acá.',
    emailLocked: 'No editable',
    password: 'Contraseña',
    passwordHint: 'La que usás para entrar al panel.',
    change: 'Cambiar',
    current: 'Contraseña actual',
    next: 'Nueva contraseña',
    nextHint: 'Completá los requisitos y confirmá la nueva contraseña.',
    confirm: 'Repetí la nueva',
    cancel: 'Cancelar',
    save: 'Guardar contraseña',
    saved: 'Listo, cambiamos tu contraseña.'
  }
} as const
