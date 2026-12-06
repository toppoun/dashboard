import { deviceGrids } from '../../domain/grid'
import type { WidgetDefinition } from '../../domain/widget'

export const dummyDefinition: WidgetDefinition = {
  type: 'dummy',
  name: 'Dummy',
  sizes: {
    desktop: {
      min: { w: 1, h: 1 },
      standard: { w: 4, h: 2 },
      max: { w: deviceGrids.desktop.columns, h: deviceGrids.desktop.rows },
    },
    mobile: {
      min: { w: 1, h: 1 },
      standard: { w: 2, h: 2 },
      max: { w: deviceGrids.mobile.columns, h: deviceGrids.mobile.rows },
    },
  },
}
