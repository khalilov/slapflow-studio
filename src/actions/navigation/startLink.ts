import { type Action } from 'slapflow'
import { anchorPointer } from '../../helpers/anchorPointer'
import { toWorld } from '../../helpers/toWorld'
import { type EditorState, type PointerInput } from '../../types'

export const startLink: Action<EditorState> = ({ context, input }) => {
  const hit = context.pointer.hit
  const event = input as PointerInput

  if (hit?.type === 'port') {
    context.pointer = {
      ...anchorPointer(context, event.x, event.y),
      mode: 'link',
      nodeId: hit.nodeId,
      linkKind: hit.kind,
      linkTarget: toWorld(context, event.x, event.y),
    }
    context.selection = null
    context.needsRender = true
  }
}
