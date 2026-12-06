import { describe, expect, it } from 'vitest'
import { deviceGrids } from '../domain/grid'
import { gridToPixelRect } from './grid'

const desktop = deviceGrids.desktop
const mobile = deviceGrids.mobile
const desktopPage = { width: 960, height: 480 }
const firstCell = { x: 0, y: 0, w: 1, h: 1 }

describe('device grids', () => {
  it('defines the Desktop and Mobile dimensions and spacing', () => {
    expect(desktop).toEqual({
      columns: 12, rows: 6, gap: 12, padding: 24, minPageWidth: 960, minPageHeight: 480,
    })
    expect(mobile).toEqual({
      columns: 4, rows: 8, gap: 8, padding: 16, minPageWidth: 320, minPageHeight: 480,
    })
  })
})

describe('gridToPixelRect', () => {
  it('starts the first cell at the page padding', () => {
    expect(gridToPixelRect(firstCell, desktopPage, desktop))
      .toEqual({ left: 24, top: 24, width: 65, height: 62 })
  })

  it('uses axis-specific cells and includes only the gaps between occupied cells', () => {
    const rect = { x: 2, y: 4, w: 2, h: 3 }

    expect(gridToPixelRect(rect, { width: 320, height: 480 }, mobile))
      .toEqual({ left: 164, top: 244, width: 140, height: 163 })
  })

  it('resizes cells independently on each axis', () => {
    const rect = { x: 1, y: 1, w: 2, h: 2 }

    expect(gridToPixelRect(rect, { width: 1200, height: 480 }, desktop))
      .toEqual({ left: 121, top: 98, width: 182, height: 136 })
    expect(gridToPixelRect(rect, { width: 960, height: 600 }, desktop))
      .toEqual({ left: 101, top: 118, width: 142, height: 176 })
  })

  it('preserves fractional cells when there is no gap or padding', () => {
    const grid = { ...desktop, columns: 3, rows: 2, gap: 0, padding: 0 }
    const rect = { x: 1, y: 1, w: 2, h: 1 }
    const pixels = gridToPixelRect(rect, { width: 100, height: 61 }, grid)

    expect(pixels.left).toBeCloseTo(100 / 3)
    expect(pixels.top).toBe(30.5)
    expect(pixels.width).toBeCloseTo(200 / 3)
    expect(pixels.height).toBe(30.5)
  })

  it.each([
    { device: 'Desktop', grid: desktop, page: { width: 1001, height: 505 } },
    { device: 'Mobile', grid: mobile, page: { width: 351, height: 507 } },
  ])('leaves exactly one padding inset at the right and bottom edges on $device', ({ grid, page }) => {
    const rect = { x: grid.columns - 2, y: grid.rows - 2, w: 2, h: 2 }
    const pixels = gridToPixelRect(rect, page, grid)

    expect(pixels.left + pixels.width).toBeCloseTo(page.width - grid.padding, 10)
    expect(pixels.top + pixels.height).toBeCloseTo(page.height - grid.padding, 10)
  })

  it.each([
    { width: 0, height: 480 },
    { width: 180, height: 480 },
    { width: 960, height: -1 },
    { width: Number.NaN, height: 480 },
    { width: 960, height: Number.POSITIVE_INFINITY },
  ])('rejects an unusable page size %j', (page) => {
    expect(() => gridToPixelRect(firstCell, page, desktop)).toThrow(RangeError)
  })

  it.each([
    { columns: 0 },
    { rows: 1.5 },
    { columns: Number.POSITIVE_INFINITY },
    { gap: -1 },
    { gap: Number.POSITIVE_INFINITY },
    { padding: Number.NaN },
  ])('rejects invalid grid values %j', (invalid) => {
    expect(() => gridToPixelRect(firstCell, desktopPage, { ...desktop, ...invalid })).toThrow(RangeError)
  })

  it.each([
    { x: -1 },
    { y: 0.5 },
    { w: 0 },
    { h: -1 },
    { h: Number.POSITIVE_INFINITY },
    { x: Number.NaN },
  ])('rejects an invalid grid rectangle %j', (invalid) => {
    expect(() => gridToPixelRect({ ...firstCell, ...invalid }, desktopPage, desktop)).toThrow(RangeError)
  })

  it('rejects arithmetic overflow', () => {
    const grid = { ...desktop, columns: 1, gap: 0, padding: 0 }
    const page = { width: Number.MAX_VALUE, height: 480 }

    expect(() => gridToPixelRect({ ...firstCell, w: 2 }, page, grid)).toThrow(RangeError)
  })

  it('does not mutate the inputs', () => {
    const rect = Object.freeze({ x: 1, y: 1, w: 2, h: 2 })
    const page = Object.freeze({ ...desktopPage })
    const grid = Object.freeze({ ...desktop })

    expect(gridToPixelRect(rect, page, grid)).toEqual({ left: 101, top: 98, width: 142, height: 136 })
    expect(rect).toEqual({ x: 1, y: 1, w: 2, h: 2 })
    expect(page).toEqual(desktopPage)
    expect(grid).toEqual(desktop)
  })
})
