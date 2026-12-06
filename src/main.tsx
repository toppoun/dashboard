import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'

const root = document.getElementById('root')
if (!root) {
  throw new Error('Dashboard root element is missing')
}

const initialDevice = window.matchMedia('(width < 768px) and (pointer: coarse)').matches
  ? 'mobile'
  : 'desktop'

createRoot(root).render(
  <StrictMode>
    <App initialDevice={initialDevice} />
  </StrictMode>,
)
