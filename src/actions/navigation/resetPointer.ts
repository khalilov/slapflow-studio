import { type Action } from 'slapflow'
import { anchorPointer } from '../../helpers/anchorPointer'
import { type EditorState } from '../../types'

export const resetPointer: Action<EditorState> = ({ context }) => {
  const wasActive = context.pointer.mode !== 'none'
  context.pointer = anchorPointer(context, 0, 0)
  if (wasActive) {
    context.needsRender = true
  }
}
