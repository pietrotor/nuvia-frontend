import { useEffect, useState } from 'react'

const DEFAULT_DELAY_MS = 300

/**
 * Follows a value but only after it stops changing. Made for search boxes that feed a
 * query key: without it every keystroke is a request, and the answers can arrive out of
 * order.
 */
export const useDebouncedValue = <T,>(
  value: T,
  delayMs = DEFAULT_DELAY_MS
): T => {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delayMs)

    return () => clearTimeout(timer)
  }, [value, delayMs])

  return settled
}
