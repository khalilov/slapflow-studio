import { type App } from 'loomel'
import { edgeRoute } from '~/helpers/graph/edgeRoute'
import { linkColor } from '~/helpers/graph/linkColor'
import { type TreeEdge } from '~/types'
import { createEdgeArrow } from './createEdgeArrow'
import { createEdgePath } from './createEdgePath'

export type EdgeElements = {
  elements: App<SVGPathElement>[]
  update: () => void
}

export const createEdgeElements = (edge: TreeEdge, isDimmed: () => boolean): EdgeElements => {
  const { id, kind, fromNode, toNode } = edge
  const color = linkColor[kind]
  const hit = createEdgePath({ stroke: 'transparent', strokeWidth: 12, dataEdge: id, pointerEvents: 'stroke' })
  const visual = createEdgePath({ stroke: color, strokeWidth: 2 })
  const arrow = createEdgeArrow(color)
  const update = () => {
    const route = edgeRoute(fromNode, toNode, kind)
    const opacity = isDimmed() ? '0.25' : '1'

    hit.set({ d: route.d })
    visual.set({ d: route.d, opacity })
    arrow.set({ d: route.arrow, opacity })
  }

  return { elements: [hit, visual, arrow], update }
}
