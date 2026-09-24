import { html, type App } from 'loomel'
import { cn } from '~/helpers/cn'
import { type TreeNode } from '~/types'
import { nodePorts } from './nodePorts'
import { nodeSubtitle } from './nodeSubtitle'
import { nodeTitle } from './nodeTitle'

export const nodeElement = (node: TreeNode): App<HTMLDivElement> => {
  const { graphId, kind, strategy, x, y } = node

  return html('div', {
    props: {
      className: cn(['node.base', `node._${kind}`]),
      dataset: { nodeId: graphId },
    },
    children: [
      html('div', { props: { className: cn(['node.title']) } }).text(nodeTitle(node)),
      html('div', { props: { className: cn(['node.subtitle']) } }).text(nodeSubtitle(node)),
      ...(strategy?.when !== undefined ? [html('div', { props: { className: cn(['node.when']) } }).text('when')] : []),
      ...nodePorts(node),
    ],
  }).style({ transform: `translate(${x}px, ${y}px)` })
}
