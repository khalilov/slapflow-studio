import { MAX_ZOOM, MIN_ZOOM, ZOOM_STEP } from '~/helpers/graph/layout'
import { type TreeBounds } from '~/types'

export const fitToView = (
  bounds: TreeBounds | undefined,
  viewport: { width: number; height: number }
): { x: number; y: number; zoom: number } => {
  if (bounds && bounds.maxX > bounds.minX && bounds.maxY > bounds.minY) {
    const width = bounds.maxX - bounds.minX
    const height = bounds.maxY - bounds.minY
    const availableZoom = Math.min(viewport.width / width, viewport.height / height) * 0.9
    const zoom = Math.floor(Math.min(MAX_ZOOM, availableZoom) / ZOOM_STEP) * ZOOM_STEP
    const clamped = Math.max(MIN_ZOOM, Number(zoom.toFixed(2)))

    return {
      x: (viewport.width - width * clamped) / 2 - bounds.minX * clamped,
      y: (viewport.height - height * clamped) / 2 - bounds.minY * clamped,
      zoom: clamped,
    }
  }
  return { x: 40, y: 150, zoom: 1 }
}
