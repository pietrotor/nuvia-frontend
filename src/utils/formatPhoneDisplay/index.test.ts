import { describe, expect, it } from 'vitest'

import { describePhoneDisplay, formatPhoneDisplay } from './index'

describe('formatPhoneDisplay', () => {
  it('formats a Bolivian number in national shape for the business country', () => {
    expect(formatPhoneDisplay('+59170012345', 'BO')).toBe('70012345')
  })

  it('formats a foreign number in international shape for a Bolivian business', () => {
    expect(formatPhoneDisplay('+14155552671', 'BO')).toBe('+1 415 555 2671')
  })

  it('formats a Bolivian number internationally when the business is abroad', () => {
    expect(formatPhoneDisplay('+59170012345', 'US')).toBe('+591 70012345')
  })

  it('returns the original trimmed value when the shape is not valid E.164', () => {
    expect(formatPhoneDisplay('70012345', 'BO')).toBe('70012345')
  })

  it('returns the em dash placeholder for empty values', () => {
    expect(formatPhoneDisplay(null, 'BO')).toBe('—')
  })
})

describe('describePhoneDisplay', () => {
  it('reports a local number as not foreign and resolves its country', () => {
    expect(describePhoneDisplay('+59170012345', 'BO')).toEqual({
      text: '70012345',
      country: 'BO',
      isForeign: false
    })
  })

  it('flags a number from another country as foreign', () => {
    expect(describePhoneDisplay('+14155552671', 'BO')).toEqual({
      text: '+1 415 555 2671',
      country: 'US',
      isForeign: true
    })
  })

  it('does not claim a country for legacy values it cannot parse', () => {
    expect(describePhoneDisplay('70012345', 'BO')).toEqual({
      text: '70012345',
      country: undefined,
      isForeign: false
    })
  })

  it('never marks an empty value as foreign', () => {
    expect(describePhoneDisplay(null, 'BO')).toEqual({
      text: '—',
      country: undefined,
      isForeign: false
    })
  })
})
