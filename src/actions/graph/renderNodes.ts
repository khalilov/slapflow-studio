import { html, type App } from 'loomel'
import { type Action } from 'slapflow'
import { cssStyle } from '~/helpers/cssStyle'
import { nodeEntrypointNames } from '~/graph/ops'
import { type Context, type TreeNode } from '~/types'

const nodeClassName = (node: TreeNode): string => {
  const isEntry = nodeEntrypointNames(node).length > 0
  return ['node', isEntry && 'entry'].filter(Boolean).join(' ')
}

const nodeElement = (node: TreeNode): App<HTMLDivElement> => {
  const entrypointNames = nodeEntrypointNames(node)
  const isEntry = entrypointNames.length > 0
  const title = node.originalId ?? node.id
  const hasWhen = node.strategy.when !== undefined

  return html('div', {
    props: {
      className: nodeClassName(node),
      dataset: { nodeId: node.id },
      style: cssStyle({ transform: `translate(${node.x}px, ${node.y}px)` }),
    },
    children: [
      html('div', { props: { className: 'node-title', textContent: title } }),
      html('div', { props: { className: 'node-id', textContent: node.strategy.fn ?? '' } }),
      ...(hasWhen ? [html('div', { props: { className: 'node-when', textContent: 'when' } })] : []),
      ...(isEntry
        ? [html('div', { props: { className: 'node-entry', textContent: `entry: ${entrypointNames.join(', ')}` } })]
        : []),
      html('div', { props: { className: 'port in' } }),
      html('div', { props: { className: 'port then', dataset: { port: 'then' } } }),
      html('div', { props: { className: 'port catch', dataset: { port: 'catch' } } }),
    ],
  })
}

export const renderNodes: Action<Context> = ({ context }) => {
  const nodes = context.graphView?.nodes
  const tree = context.tree
  if (!nodes || !tree) {
    return
  }
  const elements = Object.values(tree.nodes).map((node) => {
    const element = nodeElement(node)

    node.update = () => {
      element.node.style.transform = `translate(${node.x}px, ${node.y}px)`
      element.node.classList.toggle('selected', context.selectedNodeId === node.id)
    }
    return element
  })

  nodes.replace(...elements)
}
