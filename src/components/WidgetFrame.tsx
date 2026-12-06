import type { ReactNode } from 'react'
import type { PixelRect } from '../layout/grid'
import styles from './WidgetFrame.module.css'

interface WidgetFrameProps {
  rect: PixelRect
  children: ReactNode
}

export function WidgetFrame({ rect, children }: WidgetFrameProps) {
  return <div className={styles.frame} style={rect}>{children}</div>
}
