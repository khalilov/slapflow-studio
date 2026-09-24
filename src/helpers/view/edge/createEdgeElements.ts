import { type App } from 'loomel'
import { edgeRoute } from '~/helpers/graph/edgeRoute'
import { linkColor } from '~/helpers/graph/linkColor'
import { type TreeEdge, type TreeNode } from '~/types'
import { createEdgeArrow } from './createEdgeArrow'
import { createEdgePath } from './createEdgePath'

export const createEdgeElements = (
  edge: TreeEdge,
  from: TreeNode,
  to: TreeNode,
  isDimmed: () => boolean
): App<SVGPathElement>[] => {
  const { graphId, kind } = edge
  const color = linkColor[kind]
  const hit = createEdgePath({ stroke: 'transparent', strokeWidth: 12, dataEdge: graphId, pointerEvents: 'stroke' })
  const visual = createEdgePath({ stroke: color, strokeWidth: 2 })
  const arrow = createEdgeArrow(color)

  edge.update = () => {
    const route = edgeRoute(from, to, kind)
    const opacity = isDimmed() ? '0.25' : '1'

    hit.set({ d: route.d })
    visual.set({ d: route.d, opacity })
    arrow.set({ d: route.arrow, opacity })
  }
  edge.update()
  return [hit, visual, arrow]
}
