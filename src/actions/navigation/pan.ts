import { type Action } from 'slapflow'
import { type EditorState, type PointerInput } from '../../types'

export const pan: Action<EditorState> = ({ context, input }) => {
  const event = input as PointerInput
  context.view.x = context.pointer.startViewX + (event.x - context.pointer.startX)
  context.view.y = context.pointer.startViewY + (event.y - context.pointer.startY)
  context.pointer.moved = true
  context.needsRender = true
}
