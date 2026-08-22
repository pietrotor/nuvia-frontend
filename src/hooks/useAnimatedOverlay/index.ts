import { useCallback, useEffect, useRef, useState } from 'react'

const OVERLAY_CLOSE_ANIMATION_MS = 350

interface IUseAnimatedOverlayInput {
  isOpen?: boolean
  onClose: () => void
}

interface IUseAnimatedOverlayResult {
  isOpen: boolean
  close: () => void
  closeAndThen: (onClosed: () => void) => void
}

/**
 * Keeps a controlled Radix overlay mounted while its exit animation runs.
 * The owner callback is deferred because most callers use it to discard the
 * payload that conditionally mounts the Drawer or Dialog.
 */
export const useAnimatedOverlay = ({
  isOpen = true,
  onClose
}: IUseAnimatedOverlayInput): IUseAnimatedOverlayResult => {
  /** Only the exit window is state; the open flag stays derived from the caller's prop. */
  const [isClosing, setIsClosing] = useState(false)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout>>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    },
    []
  )

  /**
   * The exit window ends when the caller has actually dropped the payload, never on the
   * timer: callers that keep it in the URL go through react-router, which defers the
   * update in a transition. Ending it earlier lets React paint an in-between frame where
   * the payload is still there and the overlay flashes back open before unmounting.
   */
  if (isClosing && !isOpen) setIsClosing(false)

  const scheduleClose = useCallback((onClosed: () => void) => {
    setIsClosing(true)

    if (closeTimerRef.current) return

    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null
      onClosed()
    }, OVERLAY_CLOSE_ANIMATION_MS)
  }, [])

  const close = useCallback(
    () => scheduleClose(() => onCloseRef.current()),
    [scheduleClose]
  )

  return {
    isOpen: isOpen && !isClosing,
    close,
    closeAndThen: scheduleClose
  }
}
