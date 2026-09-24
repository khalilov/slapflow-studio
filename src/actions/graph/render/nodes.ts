import { type Action } from 'slapflow'
import { isDimmed } from '~/helpers/graph/isDimmed'
import { nodeClassName } from '~/helpers/view/node/nodeClassName'
import { nodeElement } from '~/helpers/view/node/nodeElement'
import { type Context } from '~/types'

export const nodes: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const nodes = playground?.nodes

  if (!nodes || !tree) {
    return
  }

  const elements = Object.values(tree.nodes).map((node) => {
    const element = nodeElement(node)

    node.update = () => {
      const { dragging, highlight, selectedNodeId } = context
      const dimmed = isDimmed(highlight, node.id)

      element.style({ transform: `translate(${node.x}px, ${node.y}px)` })
      element.set({
        className: nodeClassName(node, selectedNodeId === node.graphId, dragging?.nodeId === node.graphId, dimmed),
      })
    }
    return element
  })

  nodes.replace(...elements)
}
