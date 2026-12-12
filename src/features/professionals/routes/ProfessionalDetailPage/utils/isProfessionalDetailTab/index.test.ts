import { describe, expect, it } from 'vitest'

import { isProfessionalDetailTab } from './index'
import { PROFESSIONAL_DETAIL_TABS } from '../../constants'

describe('isProfessionalDetailTab', () => {
  it('accepts every tab of the ficha', () => {
    for (const tab of PROFESSIONAL_DETAIL_TABS) {
      expect(isProfessionalDetailTab(tab)).toBe(true)
    }
  })

  it('rejects the tabs the ficha no longer has, so old links land on the summary', () => {
    for (const tab of [
      'appointments',
      'services',
      'schedule',
      'notifications'
    ]) {
      expect(isProfessionalDetailTab(tab)).toBe(false)
    }
    expect(isProfessionalDetailTab(null)).toBe(false)
  })
})
