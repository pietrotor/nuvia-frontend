import { describe, expect, it } from 'vitest'

import { BRANCHES_COPY } from './index'

describe('BRANCHES_COPY.notifications', () => {
  const copy = BRANCHES_COPY.notifications

  it('covers observer states including the branch limit', () => {
    expect(copy.pending).toMatch(/Pendiente/)
    expect(copy.active).toBe('Activo')
    expect(copy.paused).toBe('Pausado')
    expect(copy.limitReached).toMatch(/3/)
    expect(copy.delivery.deferred).toBe('Diferido')
    expect(copy.delivery.failed).toBe('Falló el envío')
    expect(copy.breaker).toMatch(/pausados/)
    expect(copy.budget).toMatch(/agrupar/)
    expect(copy.emptyTitle).toBeTruthy()
  })
})
