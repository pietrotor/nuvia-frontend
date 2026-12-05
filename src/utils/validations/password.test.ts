import { describe, expect, it } from 'vitest'

import {
  getPasswordRequirements,
  PASSWORD_MIN_LENGTH,
  PATTERNS
} from './patterns'

describe('password validation', () => {
  it('accepts a password that meets every visible requirement', () => {
    const password = 'NuevaClave9'

    expect(getPasswordRequirements(password)).toEqual([true, true, true, true])
    expect(password.length).toBeGreaterThanOrEqual(PASSWORD_MIN_LENGTH)
    expect(PATTERNS.password.test(password)).toBe(true)
  })

  it('does not treat whitespace as a symbol', () => {
    const password = 'NuevaClave '

    expect(getPasswordRequirements(password)).toEqual([true, true, true, false])
    expect(PATTERNS.password.test(password)).toBe(false)
  })
})
