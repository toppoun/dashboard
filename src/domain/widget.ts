import type { DeviceType, GridRect, GridSize } from './grid'

export type WidgetType = 'dummy'

export interface DummyConfig {
  readonly title: string
  readonly color: string
}

export interface WidgetInstance {
  readonly id: string
  readonly type: WidgetType
  readonly rect: GridRect
  readonly config: DummyConfig
}

export interface WidgetSizeConstraints {
  readonly min: GridSize
  readonly standard: GridSize
  readonly max: GridSize
}

export interface WidgetDefinition {
  readonly type: WidgetType
  readonly name: string
  readonly sizes: Readonly<Record<DeviceType, WidgetSizeConstraints>>
}
