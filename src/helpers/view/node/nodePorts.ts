import { html, type App } from 'loomel'
import { cn } from '~/helpers/cn'
import { type TreeNode } from '~/types'

export const nodePorts = (node: TreeNode): App[] => {
  const { kind } = node

  if (kind !== 'strategy') {
    return [html('div', { props: { className: cn(['port.base', 'port._single']) } })]
  }
  return [
    html('div', { props: { className: cn(['port.base', 'port._in']) } }),
    html('div', { props: { className: cn(['port.base', 'port._then']), dataset: { port: 'then' } } }),
    html('div', { props: { className: cn(['port.base', 'port._catch']), dataset: { port: 'catch' } } }),
  ]
}
