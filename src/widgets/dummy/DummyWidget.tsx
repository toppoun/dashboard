import type { GridSize } from '../../domain/grid'
import type { DummyConfig } from '../../domain/widget'
import styles from './DummyWidget.module.css'

interface DummyWidgetProps {
  config: DummyConfig
  size: GridSize
}

export function DummyWidget({ config, size }: DummyWidgetProps) {
  return (
    <article className={styles.widget} style={{ backgroundColor: config.color }}>
      <h2>{config.title}</h2>
      <p>{size.w} × {size.h}</p>
    </article>
  )
}
