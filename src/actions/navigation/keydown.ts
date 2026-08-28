import { type Action } from 'slapflow'
import { redo } from '../../helpers/redo'
import { undo } from '../../helpers/undo'
import { type EditorState, type KeyInput } from '../../types'

export const keydown: Action<EditorState> = ({ context, input }) => {
  const event = input as KeyInput

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
    if (event.shiftKey) {
      redo(context)
    } else {
      undo(context)
    }
  }
}
