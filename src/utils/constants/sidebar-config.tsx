import {
  Activity,
  Building2,
  CircleUserRound,
  ClipboardList,
  Layers,
  LogOut,
  Settings,
  Smartphone,
  User,
  Users,
  UsersRound,
  type ISidebarAction
} from 'design-system-eduno'

import { routerManager } from '@/routes'
import { UserRoleEnum } from '@/features/auth/types'

import type { ISidebarConfig } from '@/hooks/useSidebarConfig'

import { AppRoutesEnum } from './routes'

// Pinned under the navigation, next to the person they act on, for every role.
export const getPanelSessionActions = (
  onLogout: () => void
): ISidebarAction[] => [
  {
    title: 'Mi cuenta',
    icon: <CircleUserRound />,
    onClick: () => routerManager.to({ name: AppRoutesEnum.ACCOUNT })
  },
  {
    title: 'Cerrar sesión',
    icon: <LogOut />,
    variant: 'danger',
    onClick: onLogout
  }
]

export const getPanelSidebarConfig = (labels: {
  clients: string
  professionals: string
  services: string
}): ISidebarConfig => ({
  groups: [
    {
      title: 'Agenda',
      icon: <ClipboardList />,
      routes: [
        {
          id: AppRoutesEnum.AGENDA,
          title: 'Agenda',
          icon: <ClipboardList />,
          isActive: false,
          onClick: () => routerManager.to({ name: AppRoutesEnum.AGENDA })
        },
        {
          id: AppRoutesEnum.CONVERSATIONS,
          title: 'Conversaciones',
          icon: <Smartphone />,
          isActive: false,
          onClick: () => routerManager.to({ name: AppRoutesEnum.CONVERSATIONS })
        },
        {
          id: AppRoutesEnum.CLIENTS,
          title: labels.clients,
          icon: <Users />,
          isActive: false,
          onClick: () => routerManager.to({ name: AppRoutesEnum.CLIENTS })
        }
      ]
    },
    {
      title: 'Mi negocio',
      icon: <Building2 />,
      routes: [
        {
          id: AppRoutesEnum.SERVICES,
          title: labels.services,
          icon: <Layers />,
          isActive: false,
          onClick: () => routerManager.to({ name: AppRoutesEnum.SERVICES })
        },
        {
          id: AppRoutesEnum.PROFESSIONALS,
          title: labels.professionals,
          icon: <UsersRound />,
          isActive: false,
          onClick: () => routerManager.to({ name: AppRoutesEnum.PROFESSIONALS })
        },
        {
          id: AppRoutesEnum.BRANCHES,
          title: 'Sucursales',
          icon: <Building2 />,
          isActive: false,
          onClick: () => routerManager.to({ name: AppRoutesEnum.BRANCHES })
        },
        {
          id: AppRoutesEnum.USERS,
          title: 'Usuarios',
          icon: <User />,
          isActive: false,
          allowedRoles: [UserRoleEnum.OWNER],
          onClick: () => routerManager.to({ name: AppRoutesEnum.USERS })
        },
        {
          id: AppRoutesEnum.BUSINESS_CONFIG,
          title: 'Configuración',
          icon: <Settings />,
          isActive: false,
          allowedRoles: [UserRoleEnum.OWNER],
          onClick: () =>
            routerManager.to({ name: AppRoutesEnum.BUSINESS_CONFIG })
        }
      ]
    },
    {
      title: 'Plataforma',
      icon: <Activity />,
      routes: [
        {
          id: AppRoutesEnum.AGENT_TRACES,
          title: 'Trazas del agente',
          icon: <Activity />,
          isActive: false,
          allowedRoles: [UserRoleEnum.SUPERADMIN],
          onClick: () => routerManager.to({ name: AppRoutesEnum.AGENT_TRACES })
        }
      ]
    }
  ]
})
