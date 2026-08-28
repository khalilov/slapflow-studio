import { type EditorState } from '../types'

export const toWorld = (state: EditorState, x: number, y: number): { x: number; y: number } => ({
  x: (x - state.view.x) / state.view.zoom,
  y: (y - state.view.y) / state.view.zoom,
})
