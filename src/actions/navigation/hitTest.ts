import { type Action } from 'slapflow'
import { computeHit } from '../../helpers/computeHit'
import { type EditorState, type PointerInput } from '../../types'

export const hitTest: Action<EditorState> = ({ context, input }) => {
  context.pointer.hit = computeHit((input as PointerInput).target)
}
