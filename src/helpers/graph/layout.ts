import { type NodeKind } from '~/shared/types'

export const NODE_W = 192
export const NODE_H = 48
export const NODE_H_SMALL = 36
export const H_GAP = 96
export const V_GAP = 24
export const GAP = 24
export const MIN_ZOOM = 0.05
export const MAX_ZOOM = 1
export const ZOOM_STEP = 0.05
export const GRID_MIN_ZOOM = 0.4
export const DETAIL_FULL_ZOOM = 0.75

export const PORT_THEN_Y = 15
export const PORT_CATCH_Y = 33

export const snap = (value: number): number => Math.round(value / GAP) * GAP

export const nodeHeight = (node: { kind: NodeKind }): number =>
  node.kind === 'event' || node.kind === 'entrypoint' ? NODE_H_SMALL : NODE_H

export const nodeSnap = (node: { x: number; y: number }): void => {
  node.x = snap(node.x)
  node.y = snap(node.y)
}
