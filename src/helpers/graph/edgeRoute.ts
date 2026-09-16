import { NODE_W, PORT_CATCH_Y, PORT_THEN_Y, nodeHeight } from '~/helpers/graph/layout'
import { arrowD } from '~/helpers/arrowD'
import { roundedPath } from '~/helpers/roundedPath'
import { type EdgeKind, type GraphNode } from '~/types'

export type EdgeRoute = { d: string; arrow: string; mid: { x: number; y: number } }

const CORNER = 12

export const edgeRoute = (from: GraphNode, to: GraphNode, kind: EdgeKind): EdgeRoute => {
  const startX = from.x + NODE_W
  const startY = from.y + (kind === 'then' ? PORT_THEN_Y : kind === 'catch' ? PORT_CATCH_Y : nodeHeight(from) / 2)
  const endX = to.x
  const endY = to.y + nodeHeight(to) / 2

  if (Math.abs(endY - startY) < 1) {
    return {
      d: `M ${startX} ${startY} L ${endX} ${endY}`,
      arrow: arrowD({ x: endX, y: endY }, 0),
      mid: { x: (startX + endX) / 2, y: startY },
    }
  }

  const lane = startX + Math.max(24, (endX - startX) / 2)
  const d = roundedPath(
    [
      { x: startX, y: startY },
      { x: lane, y: startY },
      { x: lane, y: endY },
      { x: endX, y: endY },
    ],
    CORNER
  )

  return {
    d,
    arrow: arrowD({ x: endX, y: endY }, 0),
    mid: { x: lane, y: (startY + endY) / 2 },
  }
}
