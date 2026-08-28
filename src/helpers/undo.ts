import { type EditorState } from '../types'

export const undo = (state: EditorState): void => {
  const previous = state.history.past.pop()
  if (previous) {
    state.history.future.push(structuredClone(state.graph))
    state.graph = previous
    state.needsRender = true
  }
}
