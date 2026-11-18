import { type Action } from 'slapflow'
import { isDimmed } from '~/helpers/graph/isDimmed'
import { nodeClassName } from '~/helpers/view/node/nodeClassName'
import { nodeElement } from '~/helpers/view/node/nodeElement'
import { type Context } from '~/types'

export const nodes: Action<Context> = ({ context }) => {
  const { playground, tree } = context
  const host = playground?.nodes

  if (host && tree) {
    const elements = tree.nodes().map((node) => {
      const element = nodeElement(node)
      const update = () => {
        const { dragging, highlight, selectedNodeId } = context
        const dimmed = isDimmed(highlight, node.sourceId)

        element.style({ transform: `translate(${node.x}px, ${node.y}px)` })
        element.set({
          className: nodeClassName(node, selectedNodeId === node.id, dragging?.nodeId === node.id, dimmed),
        })
      }

      tree.bindNode(node.id, update)
      update()
      return element
    })

    host.replace(...elements)
  }
}
