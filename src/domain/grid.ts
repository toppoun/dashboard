export type DeviceType = 'desktop' | 'mobile'

export interface GridSize {
  readonly w: number
  readonly h: number
}

export interface GridRect extends GridSize {
  readonly x: number
  readonly y: number
}

export interface GridSpec {
  readonly columns: number
  readonly rows: number
  readonly gap: number
  readonly padding: number
  readonly minPageWidth: number
  readonly minPageHeight: number
}

export const deviceGrids: Readonly<Record<DeviceType, GridSpec>> = {
  desktop: {
    columns: 12,
    rows: 6,
    gap: 12,
    padding: 24,
    minPageWidth: 960,
    minPageHeight: 480,
  },
  mobile: {
    columns: 4,
    rows: 8,
    gap: 8,
    padding: 16,
    minPageWidth: 320,
    minPageHeight: 480,
  },
}
