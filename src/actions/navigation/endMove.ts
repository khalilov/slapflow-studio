import { type Action } from 'slapflow'
import { anchorPointer } from '../../helpers/anchorPointer'
import { type EditorState } from '../../types'

export const endMove: Action<EditorState> = ({ context }) => {
  context.pointer = anchorPointer(context, 0, 0)
  context.needsRender = true
}
