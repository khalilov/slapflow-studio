import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { nodeSnap } from '~/helpers/graph/layout'
import { type Context, type PointerInput } from '~/types'

export const panMove: Action<Context> = ({ context, input }) => {
  const { x, y } = input as PointerInput
  const { camera, drag, dragging, tree } = context

  if (dragging && tree) {
    const node = tree.nodes[dragging.nodeId]

    if (node) {
      const { zoom } = camera

      node.x = dragging.nodeX + (x - dragging.startX) / zoom
      node.y = dragging.nodeY + (y - dragging.startY) / zoom
      nodeSnap(node)
      for (const item of new Set([node, ...node.siblings])) {
        item.update?.()
      }
    }
    return
  }

  if (drag?.active) {
    set(context, 'camera.x', drag.camX + (x - drag.startX))
    set(context, 'camera.y', drag.camY + (y - drag.startY))
  }
}
