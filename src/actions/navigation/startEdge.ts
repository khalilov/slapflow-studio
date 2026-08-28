import { type Action } from 'slapflow'
import { anchorPointer } from '../../helpers/anchorPointer'
import { type EditorState } from '../../types'

export const startEdge: Action<EditorState> = ({ context }) => {
  const hit = context.pointer.hit

  if (hit?.type === 'edge') {
    context.pointer = anchorPointer(context, 0, 0)
    context.selection = { type: 'edge', id: hit.id }
    context.needsRender = true
  }
}
