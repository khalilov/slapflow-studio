import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { type Context } from '~/types'

export const createLayout: Action<Context> = ({ context }) => {
  const layout = html('section', {
    props: { id: 'layout' },
    children: ['graph', 'file', 'actions', 'run', 'selection'].map((id) => html('div', { props: { id } })),
  })

  set(context, 'layout', layout)
  document.body.append(layout.node)
}
