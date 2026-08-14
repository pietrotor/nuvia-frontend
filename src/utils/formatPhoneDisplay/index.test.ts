import { describe, expect, it } from 'vitest'

import { formatPhoneDisplay } from './index'

describe('formatPhoneDisplay', () => {
  it('spaces a Bolivian mobile number', () => {
    expect(formatPhoneDisplay('+59170012345')).toBe('+591 700 12345')
  })

  it('leaves non-Bolivian E.164 untouched', () => {
    expect(formatPhoneDisplay('+14155552671')).toBe('+14155552671')
  })

  it('returns the original when the shape is not E.164-like', () => {
    expect(formatPhoneDisplay('70012345')).toBe('70012345')
  })
})
