import type { Dashboard as DashboardData } from '../domain/dashboard'
import { deviceGrids, type DeviceType } from '../domain/grid'
import { Page } from './Page'

interface DashboardProps {
  dashboard: DashboardData
  device: DeviceType
  showGrid: boolean
}

export function Dashboard({ dashboard, device, showGrid }: DashboardProps) {
  const [page] = dashboard.pages
  if (!page) {
    return <main>No page available.</main>
  }

  return <Page key={page.id} page={page} grid={deviceGrids[device]} showGrid={showGrid} />
}
