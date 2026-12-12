import { describe, expect, it } from 'vitest'

import { appendQuestion } from '.'

describe('appendQuestion', () => {
  it('starts the text with the question when it is empty', () => {
    expect(appendQuestion('', '¿Hay estacionamiento?')).toBe(
      '¿Hay estacionamiento?\n'
    )
  })

  it('keeps what was written and leaves a blank line before the question', () => {
    expect(appendQuestion('Atendemos con cita.  \n', '¿Hay estacionamiento?')).toBe(
      'Atendemos con cita.\n\n¿Hay estacionamiento?\n'
    )
  })
})
