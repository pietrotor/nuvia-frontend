import { describe, expect, it } from 'vitest'

import {
  reorderProfessionalIds,
  reorderVisibleProfessionalIds
} from './index'

describe('reorderProfessionalIds', () => {
  it('moves the active id to the over slot', () => {
    expect(reorderProfessionalIds(['a', 'b', 'c'], 'c', 'a')).toEqual([
      'c',
      'a',
      'b'
    ])
  })

  it('appends missing ids before moving', () => {
    expect(reorderProfessionalIds(['a'], 'b', 'a')).toEqual(['b', 'a'])
  })
})

describe('reorderVisibleProfessionalIds', () => {
  it('reorders only the visible subset inside the full list', () => {
    expect(
      reorderVisibleProfessionalIds(
        ['a', 'b', 'c', 'd'],
        ['a', 'c', 'd'],
        'd',
        'a'
      )
    ).toEqual(['d', 'b', 'a', 'c'])
  })
})
