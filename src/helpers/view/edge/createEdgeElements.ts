import { type App } from 'loomel'
import { edgeRoute } from '~/helpers/graph/edgeRoute'
import { linkColor } from '~/helpers/graph/linkColor'
import { type TreeEdge, type TreeNode } from '~/types'
import { createEdgeArrow } from './createEdgeArrow'
import { createEdgePath } from './createEdgePath'

export const createEdgeElements = (edge: TreeEdge, from: TreeNode, to: TreeNode): App<SVGPathElement>[] => {
  const { id, kind } = edge
  const color = linkColor[kind]
  const hit = createEdgePath({ stroke: 'transparent', strokeWidth: 12, dataEdge: id, pointerEvents: 'stroke' })
  const visual = createEdgePath({ stroke: color, strokeWidth: 2 })
  const arrow = createEdgeArrow(color)

  edge.update = () => {
    const route = edgeRoute(from, to, kind)

    hit.set({ d: route.d })
    visual.set({ d: route.d })
    arrow.set({ d: route.arrow })
  }
  edge.update()
  return [hit, visual, arrow]
}
