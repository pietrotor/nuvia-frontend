import { useCallback, useInsertionEffect, useRef } from 'react'

/**
 * A handler whose identity never changes and that always runs the latest closure.
 *
 * For the few places where a new function identity costs more than a re-render: the
 * calendar builds its subcomponents in a memo, and a new memo means new component types
 * and a grid that remounts. React Router rebuilds `setSearchParams` on every navigation,
 * so anything derived from it is new after each click and would keep tearing the grid down.
 *
 * Not for values, only for things that are called: a stale value would go unnoticed here.
 */
export const useStableCallback = <TArgs extends unknown[], TResult>(
  callback: (...args: TArgs) => TResult
): ((...args: TArgs) => TResult) => {
  const latest = useRef(callback)

  // Insertion effects land before layout effects, so the swap always happens before
  // anything on screen has had a chance to call the handler.
  useInsertionEffect(() => {
    latest.current = callback
  })

  return useCallback((...args: TArgs) => latest.current(...args), [])
}
