import { describe, expect, it } from 'vitest'

import { toColumnLabels } from '.'

describe('toColumnLabels', () => {
  it('keeps only the first name when it already tells the column apart', () => {
    expect(
      toColumnLabels(['Valeria Mamani', 'Laura Méndez', 'Jimena Torrez'])
    ).toEqual(['Valeria', 'Laura', 'Jimena'])
  })

  it('adds the surname initial to the people who share a first name', () => {
    expect(
      toColumnLabels(['Ana Rojas', 'Ana Terceros', 'Camila Rojas'])
    ).toEqual(['Ana R.', 'Ana T.', 'Camila'])
  })

  it('falls back to the full name when the initial still collides', () => {
    expect(toColumnLabels(['Ana Rojas', 'Ana Rivas'])).toEqual([
      'Ana Rojas',
      'Ana Rivas'
    ])
  })

  it('ignores case and accents when deciding what is ambiguous', () => {
    expect(toColumnLabels(['Ángela Soto', 'angela Paz'])).toEqual([
      'Ángela S.',
      'angela P.'
    ])
  })

  it('leaves a single-word name as it is', () => {
    expect(toColumnLabels(['Daniela', 'Daniela Soto'])).toEqual([
      'Daniela',
      'Daniela S.'
    ])
  })

  it('collapses extra whitespace', () => {
    expect(toColumnLabels(['  Camila   Rojas  '])).toEqual(['Camila'])
  })

  it('survives an empty name', () => {
    expect(toColumnLabels(['', 'Laura Méndez'])).toEqual(['', 'Laura'])
  })
})
