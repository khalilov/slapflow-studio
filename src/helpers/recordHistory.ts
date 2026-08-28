import { type EditorState } from '../types'

export const recordHistory = (state: EditorState): void => {
  state.history.past.push(structuredClone(state.graph))
  if (state.history.past.length > 100) {
    state.history.past.shift()
  }
  state.history.future.length = 0
}
