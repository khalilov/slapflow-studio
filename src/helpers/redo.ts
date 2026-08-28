import { type EditorState } from '../types'

export const redo = (state: EditorState): void => {
  const next = state.history.future.pop()
  if (next) {
    state.history.past.push(structuredClone(state.graph))
    state.graph = next
    state.needsRender = true
  }
}
