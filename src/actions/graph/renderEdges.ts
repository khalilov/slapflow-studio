import { type Action } from 'slapflow'
import { createEdgeElements } from '~/helpers/view/edge/createEdgeElements'
import { type Context } from '~/types'

export const renderEdges: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const edges = playground?.edges

  if (!edges || !tree) {
    return
  }

  const elements = Object.values(tree.edges).flatMap((edge) => {
    const from = tree.nodes[edge.from]
    const to = tree.nodes[edge.to]

    return from && to ? createEdgeElements(edge, from, to) : []
  })

  edges.replace(...elements)
}
