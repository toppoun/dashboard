import type { GridRect, GridSpec } from '../domain/grid'

export interface PixelSize {
  readonly width: number
  readonly height: number
}

export interface PixelRect extends PixelSize {
  readonly left: number
  readonly top: number
}

function cellSize(pageSize: number, count: number, gap: number, padding: number): number {
  if (!Number.isSafeInteger(count) || count < 1) {
    throw new RangeError('Grid track count must be a positive integer')
  }

  const size = (pageSize - 2 * padding - (count - 1) * gap) / count
  if (!Number.isFinite(size) || size <= 0) {
    throw new RangeError('Page size must leave a positive finite area for each cell')
  }
  return size
}

export function gridToPixelRect(rect: GridRect, page: PixelSize, grid: GridSpec): PixelRect {
  const { x, y, w, h } = rect
  const { columns, rows, gap, padding } = grid

  if (![x, y, w, h].every(Number.isSafeInteger) || x < 0 || y < 0 || w < 1 || h < 1) {
    throw new RangeError('Grid position must be nonnegative and size must be positive, in integers')
  }
  if (![gap, padding].every(Number.isFinite) || gap < 0 || padding < 0) {
    throw new RangeError('Grid gap and padding must be nonnegative finite numbers')
  }

  const cellWidth = cellSize(page.width, columns, gap, padding)
  const cellHeight = cellSize(page.height, rows, gap, padding)
  const left = padding + x * (cellWidth + gap)
  const top = padding + y * (cellHeight + gap)
  const width = w * cellWidth + (w - 1) * gap
  const height = h * cellHeight + (h - 1) * gap

  if (![left, top, width, height].every(Number.isFinite)) {
    throw new RangeError('Pixel rectangle must be finite')
  }
  return { left, top, width, height }
}
