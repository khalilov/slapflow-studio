import { type Action } from 'slapflow'
import { findNode } from '../../graph/ops'
import { snap } from '../../graph/layout'
import { type EditorState, type PointerInput } from '../../types'

export const moveNode: Action<EditorState> = ({ context, input }) => {
  const nodeId = context.pointer.nodeId
  const event = input as PointerInput

  if (nodeId) {
    const node = findNode(context.graph, nodeId)

    if (node) {
      const dx = (event.x - context.pointer.startX) / context.view.zoom
      const dy = (event.y - context.pointer.startY) / context.view.zoom
      node.x = snap(context.pointer.startNodeX + dx)
      node.y = snap(context.pointer.startNodeY + dy)
      context.pointer.moved = true
      context.needsRender = true
    }
  }
}
