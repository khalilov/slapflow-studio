import { type Action } from 'slapflow'
import { undo as undoState } from '../../helpers/undo'
import { type EditorState } from '../../types'

export const undo: Action<EditorState> = ({ context }) => undoState(context)
