import { describe, expect, it } from 'vitest'

import { toDepositQrImageUrl } from './index'

describe('toDepositQrImageUrl', () => {
  it('builds the authenticated image endpoint for a QR', () => {
    expect(toDepositQrImageUrl('qr-id')).toBe(
      '/api/v1/deposit-qrs/qr-id/image'
    )
  })
})
