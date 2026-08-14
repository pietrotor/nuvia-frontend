import { describe, expect, it } from 'vitest'

import { getErrorCode } from './index'

describe('getErrorCode', () => {
  it('reads as a code the receptionist can dictate', () => {
    expect(getErrorCode(new TypeError('slot is not iterable'))).toMatch(
      /^NX-[0-9A-Z]{6}$/
    )
  })

  it('gives the same code to the same crash', () => {
    expect(getErrorCode(new TypeError('slot is not iterable'))).toBe(
      getErrorCode(new TypeError('slot is not iterable'))
    )
  })

  it('tells two different crashes apart', () => {
    expect(getErrorCode(new Error('agenda'))).not.toBe(
      getErrorCode(new Error('clientas'))
    )
  })

  it('handles a thrown value that is not an Error', () => {
    expect(getErrorCode('boom')).toMatch(/^NX-[0-9A-Z]{6}$/)
    expect(getErrorCode(undefined)).toMatch(/^NX-[0-9A-Z]{6}$/)
  })
})
