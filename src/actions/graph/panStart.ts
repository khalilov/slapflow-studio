import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { type Context, type PointerInput } from '~/types'

export const panStart: Action<Context> = ({ context, input }) => {
  const { x, y, target } = input as PointerInput
  const nodeEl = target instanceof Element ? target.closest<HTMLElement>('[data-node-id]') : null
  const nodeId = nodeEl?.dataset.nodeId

  if (nodeId && context.tree) {
    const node = context.tree.nodes[nodeId]
    if (node) {
      const selected = context.selectedNodeId ? context.tree.nodes[context.selectedNodeId] : undefined

      context.selectedNodeId = nodeId
      selected?.update?.()
      node.update?.()
      console.info('selected node', { id: node.originalId ?? node.id, strategy: node.strategy })
      set(context, 'nodeDrag', { nodeId, startX: x, startY: y, nodeX: node.x, nodeY: node.y })
      return
    }
  }

  if (context.selectedNodeId && context.tree) {
    const selected = context.tree.nodes[context.selectedNodeId]

    context.selectedNodeId = undefined
    selected?.update?.()
  }

  set(context, 'drag', { active: true, startX: x, startY: y, camX: context.camera.x, camY: context.camera.y })
}
