import { useLayoutEffect } from 'react'

import { useDrawerStackStore } from '@/store/useDrawerStackStore'

import type { IUseDrawerLayerInput, IUseDrawerLayerResult } from './types'

export const useDrawerLayer = ({
  id,
  requestedOpen
}: IUseDrawerLayerInput): IUseDrawerLayerResult => {
  const stack = useDrawerStackStore(state => state.stack)
  const push = useDrawerStackStore(state => state.push)
  const remove = useDrawerStackStore(state => state.remove)

  useLayoutEffect(() => {
    if (requestedOpen) {
      push(id)
      return () => remove(id)
    }

    remove(id)
    return undefined
  }, [id, requestedOpen, push, remove])

  const isInStack = stack.includes(id)
  const isTop = stack[stack.length - 1] === id

  return {
    open: isTop,
    forceMount: isInStack && !isTop
  }
}

export type { IUseDrawerLayerInput, IUseDrawerLayerResult } from './types'
