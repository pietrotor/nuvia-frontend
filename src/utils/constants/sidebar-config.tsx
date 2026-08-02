import { routerManager } from '@/routes'
import {
  Settings,
  Users,
  CircleUserRound,
  Building2
} from 'design-system-eduno'
import { AdminRoutesEnum } from './routes'

export const ADMIN_SIDEBAR_CONFIG = {
  groups: [
    {
      title: 'Propiedades',
      icon: <Building2 />,
      onClick: () =>
        routerManager.to({
          name: AdminRoutesEnum.PROPERTIES_LIST
        })
    },
    {
      title: 'Cuenta y configuraciones',
      icon: <Settings />,
      routes: [
        {
          id: AdminRoutesEnum.USERS,
          title: 'Usuarios',
          icon: <Users />,
          isActive: false,
          onClick: () =>
            routerManager.to({
              name: AdminRoutesEnum.USERS
            })
        },
        {
          title: 'Mi perfil',
          icon: <CircleUserRound />,
          isActive: false,
          onClick: () => console.log('Navigating to Profile')
        },
        {
          title: 'Configuraciones',
          icon: <Settings />,
          isActive: false,
          onClick: () => console.log('Navigating to Settings')
        }
      ]
    }
  ]
}
