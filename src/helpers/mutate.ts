import { type EditorState } from '../types'
import { recordHistory } from './recordHistory'

export const mutate = (state: EditorState, apply: (state: EditorState) => void): void => {
  recordHistory(state)
  state.needsRender = true
  apply(state)
}
