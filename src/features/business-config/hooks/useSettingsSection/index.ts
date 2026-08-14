import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

import { SettingsSectionEnum } from '../../types'

const SECTION_PARAM = 'section'

const DEFAULT_SECTION = SettingsSectionEnum.ASSISTANT

const isSettingsSection = (
  value: string | null
): value is SettingsSectionEnum =>
  Object.values(SettingsSectionEnum).includes(value as SettingsSectionEnum)

/**
 * The open section lives in the URL and every change pushes history, so on the phone the
 * menu behaves like the settings list of the phone itself: you enter a section and the
 * back button takes you out. On a wide screen nothing is "entered" — `selected` is null
 * until she picks one, and `section` already holds the one the panel should show.
 */
export const useSettingsSection = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const param = searchParams.get(SECTION_PARAM)
  const selected = isSettingsSection(param) ? param : null

  const patchSection = useCallback(
    (next: SettingsSectionEnum | null) => {
      setSearchParams(current => {
        const params = new URLSearchParams(current)

        if (next === null) params.delete(SECTION_PARAM)
        else params.set(SECTION_PARAM, next)

        return params
      })
    },
    [setSearchParams]
  )

  const open = useCallback(
    (next: SettingsSectionEnum) => patchSection(next),
    [patchSection]
  )

  const close = useCallback(() => patchSection(null), [patchSection])

  return { selected, section: selected ?? DEFAULT_SECTION, open, close }
}
