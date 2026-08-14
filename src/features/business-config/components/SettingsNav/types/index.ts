import type { SettingsSectionEnum } from '../../../types'

export interface ISettingsNavProps {
  /** `list` is the phone menu you enter; `rail` is the column that stays beside the panel. */
  variant: 'list' | 'rail'
  selected: SettingsSectionEnum
  onSelect: (section: SettingsSectionEnum) => void
  className?: string
}
