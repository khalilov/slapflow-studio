import { html, svg } from 'loomel'
import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { cn } from '~/helpers/cn'
import { type Context } from '~/types'

export const createViewGraph: Action<Context> = ({ context }) => {
  const { layout } = context
  const edges = svg('svg', { props: { class: cn(['playground.edges']) } })
  const labels = html('div', { props: { className: cn(['playground.labels']) } })
  const nodes = html('div', { props: { className: cn(['playground.nodes']) } })
  const world = html('div', {
    props: { className: cn(['playground.world']) },
    children: [edges, labels, nodes],
  })
  const root = html('div', {
    props: { className: cn(['playground.base']) },
    children: [world],
  })

  set(context, 'playground', { root, world, edges, labels, nodes })
  set(context, 'view.graph', root)
  layout.find('#graph')?.append(root)
}
