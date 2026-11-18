import { type Action } from 'slapflow'
import { isDimmed } from '~/helpers/graph/isDimmed'
import { createEdgeElements } from '~/helpers/view/edge/createEdgeElements'
import { type Context } from '~/types'

export const edges: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const host = playground?.edges

  if (host && tree) {
    const elements = tree.edges().flatMap((edge) => {
      const { elements: paths, update } = createEdgeElements(edge, () =>
        isDimmed(context.highlight, edge.fromNode.sourceId, edge.toNode.sourceId)
      )

      tree.bindEdge(edge.id, update)
      update()
      return paths
    })

    host.replace(...elements)
  }
}
