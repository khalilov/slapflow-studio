import { html } from 'loomel'
import { type Action } from 'slapflow'
import { cssStyle } from '~/helpers/cssStyle'
import { edgeRoute } from '~/helpers/graph/edgeRoute'
import { linkColor } from '~/helpers/graph/linkColor'
import { type Context } from '~/types'

export const renderLabels: Action<Context> = ({ context }) => {
  const labels = context.graphView?.labels
  const tree = context.tree
  if (!labels || !tree) {
    return
  }

  const elements = Object.values(tree.labels).flatMap((label) => {
    const edge = tree.edges[label.edgeId]

    if (edge) {
      const from = tree.nodes[edge.from]
      const to = tree.nodes[edge.to]

      if (from && to) {
        const element = html('div', {
          props: {
            className: 'edge-label',
            textContent: edge.when ? `when ${JSON.stringify(edge.when)}` : edge.kind,
            style: cssStyle({ color: linkColor[edge.kind] }),
          },
        })

        label.update = () => {
          const { mid } = edgeRoute(from, to, edge.kind)

          element.node.style.transform = `translate(${mid.x}px, ${mid.y}px) translate(-50%, -100%)`
        }
        label.update()
        return [element]
      }
    }
    return []
  })

  labels.replace(...elements)
}
