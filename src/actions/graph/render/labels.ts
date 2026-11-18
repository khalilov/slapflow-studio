import { html } from 'loomel'
import { type Action } from 'slapflow'
import { cn } from '~/helpers/cn'
import { edgeRoute } from '~/helpers/graph/edgeRoute'
import { isDimmed } from '~/helpers/graph/isDimmed'
import { linkColor } from '~/helpers/graph/linkColor'
import { type Context } from '~/types'

export const labels: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const host = playground?.labels

  if (host && tree) {
    const elements = tree.edges().flatMap((edge) => {
      const { kind } = edge
      const element = html('div', { props: { className: cn(['edge.label']) } })
        .text(edge.when ? `when ${JSON.stringify(edge.when)}` : kind)
        .style({ color: linkColor[kind] })
      const update = () => {
        const { mid } = edgeRoute(edge.fromNode, edge.toNode, kind)
        const dimmed = isDimmed(context.highlight, edge.fromNode.sourceId, edge.toNode.sourceId)

        element.style({
          transform: `translate(${mid.x}px, ${mid.y}px) translate(-50%, -100%)`,
          opacity: dimmed ? '0.25' : '1',
        })
      }

      tree.bindEdge(edge.id, update)
      update()
      return [element]
    })

    host.replace(...elements)
  }
}
