import { type Action } from 'slapflow'
import { anchorPointer } from '../../helpers/anchorPointer'
import { type EditorState, type PointerInput } from '../../types'

export const startPan: Action<EditorState> = ({ context, input }) => {
  const event = input as PointerInput
  context.pointer = { ...anchorPointer(context, event.x, event.y), mode: 'pan' }
  context.needsRender = true
}
