import { html } from 'loomel'
import { type Action } from 'slapflow'
import { cn } from '~/helpers/cn'
import { edgeRoute } from '~/helpers/graph/edgeRoute'
import { isDimmed } from '~/helpers/graph/isDimmed'
import { linkColor } from '~/helpers/graph/linkColor'
import { type Context } from '~/types'

export const labels: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const labels = playground?.labels

  if (!labels || !tree) {
    return
  }

  const elements = Object.values(tree.labels).flatMap((label) => {
    const edge = tree.edges[label.edgeId]

    if (edge) {
      const from = tree.nodes[edge.from]
      const to = tree.nodes[edge.to]

      if (from && to) {
        const element = html('div', { props: { className: cn(['edge.label']) } })
          .text(edge.when ? `when ${JSON.stringify(edge.when)}` : edge.kind)
          .style({ color: linkColor[edge.kind] })

        label.update = () => {
          const { mid } = edgeRoute(from, to, edge.kind)

          element.style({
            transform: `translate(${mid.x}px, ${mid.y}px) translate(-50%, -100%)`,
            opacity: isDimmed(context.highlight, from.id, to.id) ? '0.25' : '1',
          })
        }
        label.update()
        return [element]
      }
    }
    return []
  })

  labels.replace(...elements)
}
