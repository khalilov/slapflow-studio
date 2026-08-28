import { type Action } from 'slapflow'
import { type EditorState } from '../../types'

export const setRunInput: Action<EditorState> = ({ context, props }) => {
  context.runInput = props.value as string
  context.needsRender = true
}
