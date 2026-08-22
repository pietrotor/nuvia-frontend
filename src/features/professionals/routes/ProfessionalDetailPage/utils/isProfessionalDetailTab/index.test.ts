import { describe, expect, it } from 'vitest'

import { isProfessionalDetailTab } from './index'
import { PROFESSIONAL_DETAIL_TABS } from '../../constants'

describe('isProfessionalDetailTab', () => {
  it('accepts every tab of the ficha, including notifications', () => {
    expect(PROFESSIONAL_DETAIL_TABS).toContain('notifications')
    for (const tab of PROFESSIONAL_DETAIL_TABS) {
      expect(isProfessionalDetailTab(tab)).toBe(true)
    }
    expect(isProfessionalDetailTab('hours')).toBe(false)
  })
})
