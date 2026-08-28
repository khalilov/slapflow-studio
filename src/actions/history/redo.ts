import { type Action } from 'slapflow'
import { redo as redoState } from '../../helpers/redo'
import { type EditorState } from '../../types'

export const redo: Action<EditorState> = ({ context }) => redoState(context)
