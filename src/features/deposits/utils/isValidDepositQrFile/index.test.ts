import { describe, expect, it } from 'vitest'

import { DEPOSIT_QR_MAX_SIZE_BYTES } from '../../constants'
import { isValidDepositQrFile } from './index'

const anImage = (type: string, size = 1) =>
  new File([new Uint8Array(size)], 'qr', { type })

describe('isValidDepositQrFile', () => {
  it.each(['image/png', 'image/jpeg', 'image/webp'])(
    'accepts a non-empty %s image',
    type => {
      expect(isValidDepositQrFile(anImage(type))).toBe(true)
    }
  )

  it('accepts an image exactly at the size limit', () => {
    expect(
      isValidDepositQrFile(
        anImage('image/png', DEPOSIT_QR_MAX_SIZE_BYTES)
      )
    ).toBe(true)
  })

  it('rejects an image over the size limit', () => {
    expect(
      isValidDepositQrFile(
        anImage('image/png', DEPOSIT_QR_MAX_SIZE_BYTES + 1)
      )
    ).toBe(false)
  })

  it('rejects an empty image', () => {
    expect(isValidDepositQrFile(anImage('image/png', 0))).toBe(false)
  })

  it('rejects an unsupported MIME type', () => {
    expect(isValidDepositQrFile(anImage('image/gif'))).toBe(false)
  })
})
