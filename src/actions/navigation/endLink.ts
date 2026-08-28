import { type Action } from 'slapflow'
import { addEdge } from '../../graph/ops'
import { computeHit } from '../../helpers/computeHit'
import { anchorPointer } from '../../helpers/anchorPointer'
import { mutate } from '../../helpers/mutate'
import { type EditorState, type PointerInput } from '../../types'

export const endLink: Action<EditorState> = ({ context, input }) => {
  const hit = computeHit((input as PointerInput).target)
  const { nodeId, linkKind } = context.pointer

  if (hit.type === 'node' && nodeId && linkKind && hit.id !== nodeId) {
    mutate(context, (state) => addEdge(state.graph, nodeId, hit.id, linkKind))
  }
  context.pointer = anchorPointer(context, 0, 0)
  context.needsRender = true
}
