import { type Action } from 'slapflow'
import { isDimmed } from '~/helpers/graph/isDimmed'
import { createEdgeElements } from '~/helpers/view/edge/createEdgeElements'
import { type Context } from '~/types'

export const edges: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const edges = playground?.edges

  if (!edges || !tree) {
    return
  }

  const elements = Object.values(tree.edges).flatMap((edge) => {
    const from = tree.nodes[edge.from]
    const to = tree.nodes[edge.to]

    return from && to ? createEdgeElements(edge, from, to, () => isDimmed(context.highlight, from.id, to.id)) : []
  })

  edges.replace(...elements)
}
