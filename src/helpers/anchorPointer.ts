import { type EditorState, type PointerState } from '../types'

export const anchorPointer = (state: EditorState, x: number, y: number): PointerState => ({
  mode: 'none',
  hit: null,
  startX: x,
  startY: y,
  startViewX: state.view.x,
  startViewY: state.view.y,
  startNodeX: 0,
  startNodeY: 0,
  nodeId: null,
  linkKind: null,
  linkTarget: null,
  moved: false,
})
