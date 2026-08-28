import { type PointerState } from '../types'

export const freshPointer = (): PointerState => ({
  mode: 'none',
  hit: null,
  startX: 0,
  startY: 0,
  startViewX: 0,
  startViewY: 0,
  startNodeX: 0,
  startNodeY: 0,
  nodeId: null,
  linkKind: null,
  linkTarget: null,
  moved: false,
})
