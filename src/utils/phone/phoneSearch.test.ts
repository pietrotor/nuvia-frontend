import { describe, expect, it } from 'vitest'

import {
  buildPhoneSearchTerms,
  matchesResourceSearch,
  phoneMatchesSearch
} from './phoneSearch'

describe('phoneSearch', () => {
  it('builds national and E.164 terms for Bolivia', () => {
    const terms = buildPhoneSearchTerms('70012345', 'BO')
    expect(terms).toContain('70012345')
    expect(terms).toContain('+59170012345')
  })

  it('matches stored E.164 against a national query', () => {
    expect(phoneMatchesSearch('+59170012345', '70012345', 'BO')).toBe(true)
  })

  it('matches formatted input with separators', () => {
    expect(phoneMatchesSearch('+59170012345', '7001-2345', 'BO')).toBe(true)
  })

  it('does not match unrelated numbers', () => {
    expect(phoneMatchesSearch('+59170012345', '80099999', 'BO')).toBe(false)
  })

  it('matches resource search across name and phone fields', () => {
    expect(
      matchesResourceSearch(
        ['Sucursal Centro', '+59170012345'],
        '70012345',
        'BO'
      )
    ).toBe(true)
  })
})
