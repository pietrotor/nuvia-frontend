import { afterEach, describe, expect, it, vi } from 'vitest'

import { toSlotAnchor } from '.'

const scrollTo = (x: number, y: number) => {
  vi.stubGlobal('window', { scrollX: x, scrollY: y })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('toSlotAnchor', () => {
  it('turns the rectangle a drag drew into its size and place', () => {
    scrollTo(0, 0)

    expect(
      toSlotAnchor({
        bounds: { x: 320, y: 480, top: 200, bottom: 320, left: 140, right: 300 }
      })
    ).toEqual({ top: 200, left: 140, width: 160, height: 120 })
  })

  it('discounts the scroll of the page, because the popover is placed in the viewport', () => {
    // The library reports the selection in page coordinates, and `position: fixed` does not
    // know about them: the same rectangle sits higher on screen once the page has scrolled.
    scrollTo(30, 500)

    expect(
      toSlotAnchor({
        bounds: { x: 320, y: 480, top: 700, bottom: 760, left: 140, right: 300 }
      })
    ).toEqual({ top: 200, left: 110, width: 160, height: 60 })
  })

  it('gives a tap no size, so the choice opens beside the point it happened at', () => {
    scrollTo(0, 0)

    expect(
      toSlotAnchor({ box: { x: 140, y: 700, clientX: 140, clientY: 200 } })
    ).toEqual({ top: 200, left: 140, width: 0, height: 0 })
  })

  it('reports nothing when the grid said nothing about where the selection was', () => {
    scrollTo(0, 0)

    expect(toSlotAnchor({})).toBeUndefined()
  })
})
