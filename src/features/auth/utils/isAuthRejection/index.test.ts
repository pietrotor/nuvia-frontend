import { AxiosError, AxiosHeaders } from 'axios'
import { describe, expect, it } from 'vitest'

import { isAuthRejection } from '.'

const withStatus = (status: number): AxiosError => {
  const error = new AxiosError('failed')
  const config = { headers: new AxiosHeaders() }

  error.response = {
    status,
    statusText: '',
    data: {},
    headers: {},
    config
  }

  return error
}

describe('isAuthRejection', () => {
  it('recognises a rejected token', () => {
    expect(isAuthRejection(withStatus(401))).toBe(true)
  })

  it('recognises a forbidden session', () => {
    expect(isAuthRejection(withStatus(403))).toBe(true)
  })

  it('does not blame the session for a server fault', () => {
    expect(isAuthRejection(withStatus(500))).toBe(false)
  })

  it('does not blame the session for a request without a response', () => {
    expect(isAuthRejection(new AxiosError('Network Error'))).toBe(false)
  })

  it('handles anything that is not an axios error', () => {
    expect(isAuthRejection(new Error('boom'))).toBe(false)
    expect(isAuthRejection(null)).toBe(false)
    expect(isAuthRejection(undefined)).toBe(false)
  })
})
