import { routerManager } from '@/routes'
import { ClipboardList } from 'design-system-eduno'

import type { ISidebarConfig } from '@/hooks/useSidebarConfig'

import { AppRoutesEnum } from './routes'

export const PANEL_SIDEBAR_CONFIG: ISidebarConfig = {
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
          onClick: () =>
            routerManager.to({
              name: AppRoutesEnum.AGENDA
            })
        }
      ]
    }
  ]
}
