import { useState } from 'react'
import { Dashboard } from './components/Dashboard'
import type { DeviceType } from './domain/grid'
import { sampleDashboard } from './fixtures/sampleDashboard'
import styles from './App.module.css'

interface AppProps {
  initialDevice: DeviceType
}

function App({ initialDevice }: AppProps) {
  const [device, setDevice] = useState(initialDevice)
  const [showGrid, setShowGrid] = useState(true)

  return (
    <>
      <header className={styles.header}>
        <h1>Dashboard</h1>
        <div className={styles.controls} role="group" aria-label="Layout preview">
          <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>
            Desktop
          </button>
          <button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}>
            Mobile
          </button>
          <button type="button" aria-pressed={showGrid} onClick={() => setShowGrid((visible) => !visible)}>
            Grid
          </button>
        </div>
      </header>
      <Dashboard dashboard={sampleDashboard[device]} device={device} showGrid={showGrid} />
    </>
  )
}

export default App
