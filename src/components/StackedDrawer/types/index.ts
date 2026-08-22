import type { IDrawerProps } from 'design-system-eduno'

import type { DrawerLayerId } from '../constants'

export type TDrawerLayerId = `${DrawerLayerId}`

export interface IStackedDrawerProps extends IDrawerProps {
  layerId: TDrawerLayerId
}
