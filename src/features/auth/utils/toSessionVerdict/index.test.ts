import { describe, expect, it } from 'vitest'

import type { ISessionSignals } from '@/features/auth/types'

import { toSessionVerdict } from '.'

const signals = (
  overrides: Partial<ISessionSignals> = {}
): ISessionSignals => ({
  hasToken: false,
  hasUser: false,
  isResolving: false,
  isRejected: false,
  hasError: false,
  ...overrides
})

/** Every shape a session can take, so the invariant below is checked against all of them. */
const everyCombination = (): ISessionSignals[] => {
  const flags = [false, true]

  return flags.flatMap(hasToken =>
    flags.flatMap(hasUser =>
      flags.flatMap(isResolving =>
        flags.flatMap(isRejected =>
          flags.map(hasError =>
            signals({ hasToken, hasUser, isResolving, isRejected, hasError })
          )
        )
      )
    )
  )
}

describe('toSessionVerdict', () => {
  it('has nobody to let in without a cookie', () => {
    expect(toSessionVerdict(signals())).toBe('anonymous')
  })

  it('waits while the API is being asked', () => {
    expect(
      toSessionVerdict(signals({ hasToken: true, isResolving: true }))
    ).toBe('resolving')
  })

  it('lets in a session the API vouched for', () => {
    expect(toSessionVerdict(signals({ hasToken: true, hasUser: true }))).toBe(
      'authenticated'
    )
  })

  it('turns out a token the API refused', () => {
    expect(
      toSessionVerdict(signals({ hasToken: true, isRejected: true }))
    ).toBe('anonymous')
  })

  it('does not blame the session when the API could not be reached', () => {
    expect(toSessionVerdict(signals({ hasToken: true, hasError: true }))).toBe(
      'unreachable'
    )
  })

  it('keeps a refused token out even once a user is in hand', () => {
    expect(
      toSessionVerdict(
        signals({ hasToken: true, hasUser: true, isRejected: true })
      )
    ).toBe('anonymous')
  })

  it('does not blank a working panel for a check running behind it', () => {
    expect(
      toSessionVerdict(
        signals({ hasToken: true, hasUser: true, isResolving: true })
      )
    ).toBe('authenticated')
  })

  /*
   * The two guards act on opposite verdicts — the login sends people away on `authenticated`,
   * the panel sends them back on `anonymous` — so the pair of properties below is what keeps a
   * dead cookie from bouncing the owner between the two screens forever.
   */
  it('only says authenticated for a token the API vouched for', () => {
    everyCombination()
      .filter(session => toSessionVerdict(session) === 'authenticated')
      .forEach(session => {
        expect(session.hasToken).toBe(true)
        expect(session.hasUser).toBe(true)
        expect(session.isRejected).toBe(false)
      })
  })

  it('only says anonymous when there is nothing left to wait for', () => {
    everyCombination()
      .filter(session => toSessionVerdict(session) === 'anonymous')
      .forEach(session => {
        const gone = !session.hasToken || session.isRejected
        const answered =
          !session.hasUser && !session.isResolving && !session.hasError

        expect(gone || answered).toBe(true)
      })
  })
})
