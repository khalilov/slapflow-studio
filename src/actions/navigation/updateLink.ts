import { type Action } from 'slapflow'
import { toWorld } from '../../helpers/toWorld'
import { type EditorState, type PointerInput } from '../../types'

export const updateLink: Action<EditorState> = ({ context, input }) => {
  const event = input as PointerInput
  context.pointer.linkTarget = toWorld(context, event.x, event.y)
  context.pointer.moved = true
  context.needsRender = true
}
