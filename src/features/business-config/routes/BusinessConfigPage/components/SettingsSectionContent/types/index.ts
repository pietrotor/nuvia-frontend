import type { IBusinessConfig } from '../../../../../types'
import { SettingsSectionEnum } from '../../../../../types'

export interface ISettingsSectionContentProps {
  section: SettingsSectionEnum
  config: IBusinessConfig
}
