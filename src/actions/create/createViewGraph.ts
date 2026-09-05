import { html, svg } from 'loomel'
import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { type Context } from '~/types'

export const createViewGraph: Action<Context> = ({ context }) => {
  const root = html('div', {
    props: { className: 'graph-view' },
    children: [
      html('div', {
        props: { className: 'world' },
        children: [
          svg('svg', { props: { class: 'edges' } }),
          html('div', { props: { className: 'labels' } }),
          html('div', { props: { className: 'nodes' } }),
        ],
      }),
    ],
  })

  set(context, 'graphView', {
    root,
    world: root.find('.world')!,
    edges: root.query('.edges') as SVGSVGElement,
    labels: root.find('.labels')!,
    nodes: root.find('.nodes')!,
  })
  set(context, 'view.graph', root)
  context.layout.find('#graph')?.append(root)
}
