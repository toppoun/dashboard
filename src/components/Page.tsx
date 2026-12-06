import { useLayoutEffect, useRef, useState } from 'react'
import type { Page as PageData } from '../domain/dashboard'
import type { GridSpec } from '../domain/grid'
import { gridToPixelRect, type PixelSize } from '../layout/grid'
import { DummyWidget } from '../widgets/dummy/DummyWidget'
import { WidgetFrame } from './WidgetFrame'
import styles from './Page.module.css'

interface PageProps {
  page: PageData
  grid: GridSpec
  showGrid: boolean
}

export function Page({ page, grid, showGrid }: PageProps) {
  const pageRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<PixelSize | null>(null)

  useLayoutEffect(() => {
    const element = pageRef.current
    if (!element) return

    function measure({ width, height }: PixelSize) {
      // A hidden element has no measurable page area. Keep the last usable size.
      if (width <= 0 || height <= 0) return
      setSize((previous) =>
        previous?.width === width && previous.height === height ? previous : { width, height },
      )
    }

    measure(element.getBoundingClientRect())
    const observer = new ResizeObserver(([entry]) => {
      const [box] = entry.borderBoxSize
      measure({ width: box.inlineSize, height: box.blockSize })
    })
    observer.observe(element, { box: 'border-box' })
    return () => observer.disconnect()
  }, [])

  return (
    <main className={styles.viewport} tabIndex={0} aria-label={page.name}>
      <div
        ref={pageRef}
        className={styles.page}
        style={{ minWidth: grid.minPageWidth, minHeight: grid.minPageHeight, padding: grid.padding }}
      >
        {size && page.widgets.map((widget) => (
          <WidgetFrame key={widget.id} rect={gridToPixelRect(widget.rect, size, grid)}>
            <DummyWidget config={widget.config} size={widget.rect} />
          </WidgetFrame>
        ))}
        {showGrid && (
          <div
            aria-hidden="true"
            className={styles.grid}
            style={{
              gap: grid.gap,
              gridTemplateColumns: `repeat(${grid.columns}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${grid.rows}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: grid.columns * grid.rows }, (_, index) => <span key={index} />)}
          </div>
        )}
      </div>
    </main>
  )
}
