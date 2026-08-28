import { type Action } from 'slapflow'
import { findNode } from '../../graph/ops'
import { anchorPointer } from '../../helpers/anchorPointer'
import { recordHistory } from '../../helpers/recordHistory'
import { type EditorState, type PointerInput } from '../../types'

export const startMove: Action<EditorState> = ({ context, input }) => {
  const hit = context.pointer.hit
  const event = input as PointerInput

  if (hit?.type === 'node') {
    const node = findNode(context.graph, hit.id)

    if (node) {
      recordHistory(context)
      context.pointer = {
        ...anchorPointer(context, event.x, event.y),
        mode: 'move',
        startNodeX: node.x,
        startNodeY: node.y,
        nodeId: hit.id,
      }
      context.selection = { type: 'node', id: hit.id }
      context.needsRender = true
    }
  }
}
