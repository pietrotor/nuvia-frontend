import { describe, expect, it } from 'vitest'

import { DEPOSIT_QRS_COPY } from './index'

describe('DEPOSIT_QRS_COPY', () => {
  it('keeps the empty and error copy the owner reads', () => {
    expect(DEPOSIT_QRS_COPY.emptyTitle).toBe(
      'Todavía no hay un QR para esta sucursal'
    )
    expect(DEPOSIT_QRS_COPY.loadError).toBe(
      'No pudimos cargar los QR de esta sucursal.'
    )
    expect(DEPOSIT_QRS_COPY.invalidFile).toBe(
      'Subí una imagen PNG, JPG o WEBP de hasta 10 MB.'
    )
  })
})
