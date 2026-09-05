import { type Action } from 'slapflow'
import { snap } from '~/graph/layout'
import { type Context, type PointerInput } from '~/types'

export const panMove: Action<Context> = ({ context, input }) => {
  const { x, y } = input as PointerInput

  const nodeDrag = context.nodeDrag
  if (nodeDrag && context.tree) {
    const node = context.tree.nodes[nodeDrag.nodeId]
    if (node) {
      const zoom = context.camera.zoom
      node.x = snap(nodeDrag.nodeX + (x - nodeDrag.startX) / zoom)
      node.y = snap(nodeDrag.nodeY + (y - nodeDrag.startY) / zoom)
      for (const item of new Set([node, ...node.siblings])) {
        item.update?.()
      }
    }
    return
  }

  const drag = context.drag
  if (drag?.active) {
    context.camera.x = drag.camX + (x - drag.startX)
    context.camera.y = drag.camY + (y - drag.startY)
  }
}
