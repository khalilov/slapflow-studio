import { svg } from 'loomel'
import { type Action } from 'slapflow'
import { edgeRoute } from '~/helpers/graph/edgeRoute'
import { linkColor } from '~/helpers/graph/linkColor'
import { type Context } from '~/types'

const path = (
  d: string,
  opts: { stroke: string; strokeWidth: number; dataEdge?: string; pointerEvents?: string }
): SVGPathElement =>
  svg('path', {
    props: {
      d,
      style: {
        stroke: opts.stroke,
        strokeWidth: String(opts.strokeWidth),
        fill: 'none',
        ...(opts.pointerEvents ? { pointerEvents: opts.pointerEvents } : {}),
      },
      ...(opts.dataEdge ? { 'data-edge-id': opts.dataEdge } : {}),
    },
  }).node

export const renderEdges: Action<Context> = ({ context }) => {
  const edges = context.graphView?.edges
  const tree = context.tree
  if (!edges || !tree) {
    return
  }

  const elements: SVGElement[] = []

  for (const edge of Object.values(tree.edges)) {
    const from = tree.nodes[edge.from]
    const to = tree.nodes[edge.to]
    if (!from || !to) {
      continue
    }
    const color = linkColor[edge.kind]
    const hit = path('', { stroke: 'transparent', strokeWidth: 12, dataEdge: edge.id, pointerEvents: 'stroke' })
    const visual = path('', { stroke: color, strokeWidth: 2 })
    const arrow = svg('path', { props: { style: { fill: color, stroke: 'none' } } }).node

    edge.update = () => {
      const geo = edgeRoute(from, to, edge.kind)

      hit.setAttribute('d', geo.d)
      visual.setAttribute('d', geo.d)
      arrow.setAttribute('d', geo.arrow)
    }
    edge.update()
    elements.push(hit, visual, arrow)
  }

  edges.replaceChildren(...elements)
}
