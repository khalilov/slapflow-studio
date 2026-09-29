import { html, type App } from 'loomel'
import { cn } from '~/helpers/cn'
import { type TreeNode } from '~/types'
import { nodeMeta } from './nodeMeta'
import { nodePorts } from './nodePorts'
import { nodeSubtitle } from './nodeSubtitle'
import { nodeTitle } from './nodeTitle'

export const nodeElement = (node: TreeNode): App<HTMLDivElement> => {
  const { graphId, kind, strategy, x, y } = node
  const meta = strategy ? nodeMeta(strategy) : undefined

  return html('div', {
    props: {
      className: cn(['node.base', `node._${kind}`]),
      dataset: { nodeId: graphId },
    },
    children: [
      html('div', { props: { className: cn(['node.title']) } }).text(nodeTitle(node)),
      html('div', { props: { className: cn(['node.subtitle']) } }).text(nodeSubtitle(node)),
      ...(meta
        ? [
            html('div', {
              props: { className: cn(['node.meta']) },
              children: [
                ...(meta.when !== undefined
                  ? [html('span', { props: { className: cn(['node.metaWhen']) } }).text(`? ${meta.when}`)]
                  : []),
                html('span', {
                  props: { className: cn(['node.metaMode.base', `node.metaMode._${meta.mode}`]) },
                }).text(meta.mode),
                ...(meta.props !== undefined
                  ? [html('span', { props: { className: cn(['node.metaProps']) } }).text(`{${meta.props}}`)]
                  : []),
              ],
            }),
          ]
        : []),
      ...nodePorts(node),
    ],
  }).style({ transform: `translate(${x}px, ${y}px)` })
}
