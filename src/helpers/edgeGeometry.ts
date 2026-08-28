import { NODE_H, NODE_W } from '../graph/layout'
import { type GraphEdge, type GraphNode } from '../types'
import { arrowD } from './arrowD'
import { curveD } from './curveD'

export type EdgeGeometry = {
  d: string
  arrow: string
  mid: { x: number; y: number }
}

export const edgeGeometry = (edge: GraphEdge, from: GraphNode, to: GraphNode): EdgeGeometry => {
  const start = { x: from.x + NODE_W, y: from.y + NODE_H / 2 }
  const end = { x: to.x, y: to.y + NODE_H / 2 }
  const angle = Math.atan2(end.y - start.y, end.x - start.x)
  return {
    d: curveD(start, end),
    arrow: arrowD(end, angle),
    mid: { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 - 8 },
  }
}
