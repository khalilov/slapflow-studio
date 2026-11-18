import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { nodeSnap } from '~/helpers/graph/layout'
import { type Context, type PointerInput } from '~/types'

export const move: Action<Context> = ({ context, input }) => {
  const { x, y } = input as PointerInput
  const { camera, drag, dragging, tree } = context

  if (dragging && tree) {
    const node = tree.node(dragging.nodeId)

    if (node) {
      const { zoom } = camera
      const position = {
        x: dragging.nodeX + (x - dragging.startX) / zoom,
        y: dragging.nodeY + (y - dragging.startY) / zoom,
      }

      nodeSnap(position)
      tree.moveNode(node.id, position.x, position.y)
    }
  } else if (drag?.active) {
    set(context, 'camera.x', drag.camX + (x - drag.startX))
    set(context, 'camera.y', drag.camY + (y - drag.startY))
  }
}
