import { beforeEach, describe, expect, it } from 'vitest'

import { useDrawerStackStore } from '.'

const resetStack = () => useDrawerStackStore.setState({ stack: [] })

describe('useDrawerStackStore', () => {
  beforeEach(resetStack)

  it('pushes ids so the last one is the visible layer', () => {
    const { push } = useDrawerStackStore.getState()

    push('appointmentDetail')
    push('appointmentReschedule')

    expect(useDrawerStackStore.getState().stack).toEqual([
      'appointmentDetail',
      'appointmentReschedule'
    ])
  })

  it('does not duplicate an id that is already in the stack', () => {
    const { push } = useDrawerStackStore.getState()

    push('appointmentDetail')
    push('appointmentDetail')

    expect(useDrawerStackStore.getState().stack).toEqual(['appointmentDetail'])
  })

  it('removes a layer and everything stacked above it', () => {
    const { push, remove } = useDrawerStackStore.getState()

    push('appointmentDetail')
    push('appointmentReschedule')
    push('appointmentForm')
    remove('appointmentReschedule')

    expect(useDrawerStackStore.getState().stack).toEqual(['appointmentDetail'])
  })

  it('is a no-op when the id is not in the stack', () => {
    const { push, remove } = useDrawerStackStore.getState()

    push('appointmentDetail')
    remove('appointmentForm')

    expect(useDrawerStackStore.getState().stack).toEqual(['appointmentDetail'])
  })
})
