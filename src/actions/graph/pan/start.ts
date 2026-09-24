import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { cn } from '~/helpers/cn'
import { nodeRef } from '~/helpers/graph/nodeRef'
import { type Context, type PointerInput } from '~/types'

export const start: Action<Context> = ({ context, input }) => {
  const { x, y, target } = input as PointerInput
  const { camera, playground, selectedNodeId, tree } = context
  const nodeEl = target instanceof Element ? target.closest<HTMLElement>('[data-node-id]') : null
  const nodeId = nodeEl?.dataset.nodeId

  if (nodeId && tree) {
    const node = tree.nodes[nodeId]

    if (node) {
      const selected = selectedNodeId ? tree.nodes[selectedNodeId] : undefined

      set(context, 'selectedNodeId', nodeId)
      set(context, 'selected', { kind: node.kind, ref: nodeRef(node), id: node.id })
      selected?.update?.()
      set(context, 'dragging', { nodeId, startX: x, startY: y, nodeX: node.x, nodeY: node.y })
      node.update?.()
      return
    }
  }

  playground?.root.set({ className: cn(['playground.base', 'playground._panning']) })
  set(context, 'drag', { active: true, startX: x, startY: y, camX: camera.x, camY: camera.y })
  return { type: 'skip', reason: 'pan' }
}
