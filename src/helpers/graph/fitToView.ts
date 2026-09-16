import { MAX_ZOOM, MIN_ZOOM, NODE_W, ZOOM_STEP, nodeHeight } from '~/helpers/graph/layout'
import { type GraphTree } from '~/types'

export const fitToView = (
  tree: GraphTree,
  viewport: { width: number; height: number }
): { x: number; y: number; zoom: number } => {
  const nodes = Object.values(tree.nodes)

  if (nodes.length === 0) {
    return { x: 40, y: 150, zoom: 1 }
  }
  const minX = Math.min(...nodes.map((node) => node.x))
  const minY = Math.min(...nodes.map((node) => node.y))
  const maxX = Math.max(...nodes.map((node) => node.x + NODE_W))
  const maxY = Math.max(...nodes.map((node) => node.y + nodeHeight(node)))
  const availableZoom = Math.min(viewport.width / (maxX - minX), viewport.height / (maxY - minY)) * 0.9
  const zoom = Math.floor(Math.min(MAX_ZOOM, availableZoom) / ZOOM_STEP) * ZOOM_STEP
  const clamped = Math.max(MIN_ZOOM, Number(zoom.toFixed(2)))
  return {
    x: (viewport.width - (maxX - minX) * clamped) / 2 - minX * clamped,
    y: (viewport.height - (maxY - minY) * clamped) / 2 - minY * clamped,
    zoom: clamped,
  }
}
