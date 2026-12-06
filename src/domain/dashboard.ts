import type { WidgetInstance } from './widget'

export interface Page {
  readonly id: string
  readonly name: string
  readonly widgets: readonly WidgetInstance[]
}

export interface Dashboard {
  readonly pages: readonly Page[]
}

export interface DashboardDocument {
  readonly schemaVersion: number
  readonly desktop: Dashboard
  readonly mobile: Dashboard
}
