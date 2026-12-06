import { describe, expect, it } from 'vitest'
import { deviceGrids, type DeviceType } from '../domain/grid'
import { dummyDefinition } from '../widgets/dummy/definition'
import { sampleDashboard } from './sampleDashboard'

const devices: DeviceType[] = ['desktop', 'mobile']

describe('sample dashboard', () => {
  it('has a separate page and widget instances for each device', () => {
    const { desktop, mobile } = sampleDashboard

    expect(desktop.pages).toHaveLength(1)
    expect(mobile.pages).toHaveLength(1)
    expect(desktop.pages[0]).not.toBe(mobile.pages[0])
    expect(desktop.pages[0].widgets.map(({ config }) => config.title)).toEqual(['A', 'B', 'C', 'D', 'E', 'F'])
    expect(mobile.pages[0].widgets.map(({ config }) => config.title)).toEqual(['A', 'B', 'C', 'D', 'E'])
    expect(desktop.pages[0].widgets[0].config).not.toBe(mobile.pages[0].widgets[0].config)
  })

  it('uses unique UUID v4 IDs across devices, pages, and widgets', () => {
    const ids = devices.flatMap((device) => sampleDashboard[device].pages.flatMap(
      ({ id, widgets }) => [id, ...widgets.map((widget) => widget.id)],
    ))

    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) {
      expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
    }
  })

  it('defines the dummy size constraints for both devices', () => {
    expect(dummyDefinition.sizes).toEqual({
      desktop: { min: { w: 1, h: 1 }, standard: { w: 4, h: 2 }, max: { w: 12, h: 6 } },
      mobile: { min: { w: 1, h: 1 }, standard: { w: 2, h: 2 }, max: { w: 4, h: 8 } },
    })
  })

  it.each(devices)('keeps the %s widgets within the grid without overlap', (device) => {
    const { columns, rows } = deviceGrids[device]
    const { min, max } = dummyDefinition.sizes[device]
    const occupied = new Set<number>()

    for (const widget of sampleDashboard[device].pages[0].widgets) {
      const { x, y, w, h } = widget.rect
      expect(widget.type).toBe(dummyDefinition.type)
      expect([x, y, w, h].every(Number.isInteger)).toBe(true)
      expect(x).toBeGreaterThanOrEqual(0)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(w).toBeGreaterThanOrEqual(min.w)
      expect(h).toBeGreaterThanOrEqual(min.h)
      expect(w).toBeLessThanOrEqual(max.w)
      expect(h).toBeLessThanOrEqual(max.h)
      expect(x + w).toBeLessThanOrEqual(columns)
      expect(y + h).toBeLessThanOrEqual(rows)

      for (let row = y; row < y + h; row++) {
        for (let column = x; column < x + w; column++) {
          const cell = row * columns + column
          expect(occupied.has(cell), `overlap at (${column}, ${row}) for ${widget.config.title}`).toBe(false)
          occupied.add(cell)
        }
      }
    }
  })
})
