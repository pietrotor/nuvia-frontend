import { create } from 'zustand'

import type { IDrawerStackStore } from './types'

export const useDrawerStackStore = create<IDrawerStackStore>()(set => ({
  stack: [],

  push: id =>
    set(state => {
      if (state.stack.includes(id)) return state
      return { stack: [...state.stack, id] }
    }),

  remove: id =>
    set(state => {
      const index = state.stack.indexOf(id)
      if (index === -1) return state
      return { stack: state.stack.slice(0, index) }
    })
}))
