import { describe, expect, it } from 'vitest'

import { AppointmentStatusEnum } from '../types'
import { appointmentStatusLabel, pendingDepositLabel } from '.'

describe('deposit status labels', () => {
  it('distinguishes a missing receipt from one awaiting review', () => {
    expect(pendingDepositLabel(false)).toBe('Falta seña')
    expect(pendingDepositLabel(true)).toBe('Revisar seña')
  })

  it('keeps the regular label after verification', () => {
    expect(
      appointmentStatusLabel({
        status: AppointmentStatusEnum.CONFIRMED,
        hasDepositReceipt: true
      })
    ).toBe('Confirmada')
  })
})
