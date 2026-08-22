import { describe, expect, it } from 'vitest'

import { PROFESSIONALS_COPY } from './index'

describe('PROFESSIONALS_COPY.notifications', () => {
  const copy = PROFESSIONALS_COPY.notifications

  it('covers every contact and delivery state the ficha can show', () => {
    expect(copy.pending).toMatch(/Pendiente/)
    expect(copy.active).toBe('Activo')
    expect(copy.paused).toBe('Pausado')
    expect(copy.delivery).toEqual({
      pending: 'En cola',
      deferred: 'Diferido',
      dispatching: 'Enviando',
      accepted: 'Aceptado por WhatsApp',
      delivered: 'Entregado',
      failed: 'Falló el envío',
      unknown: 'Sin confirmación',
      suppressed: 'No se envió'
    })
  })

  it('explains activation, breaker and budget degradation', () => {
    expect(copy.activationCode('AB12CD')).toBe('ACTIVAR AB12CD')
    expect(copy.emptyTitle).toBeTruthy()
    expect(copy.breaker).toMatch(/pausados/)
    expect(copy.budget).toMatch(/agrupar/)
  })
})
