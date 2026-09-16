import { type Action } from 'slapflow'
import { nodeClassName } from '~/helpers/view/node/nodeClassName'
import { nodeElement } from '~/helpers/view/node/nodeElement'
import { type Context } from '~/types'

export const renderNodes: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const nodes = playground?.nodes

  if (!nodes || !tree) {
    return
  }

  const elements = Object.values(tree.nodes).map((node) => {
    const element = nodeElement(node)

    node.update = () => {
      const { dragging, selectedNodeId } = context

      element.style({ transform: `translate(${node.x}px, ${node.y}px)` })
      element.set({
        className: nodeClassName(node, selectedNodeId === node.id, dragging?.nodeId === node.id),
      })
    }
    return element
  })

  nodes.replace(...elements)
}
