import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { type Context } from '~/types'

export const createViewSelection: Action<Context> = ({ context }) => {
  const view = html('section', {
    props: { className: 'panel selection-view' },
    children: [
      html('div', {
        props: { className: 'section' },
        children: [html('h2', { props: { textContent: 'Selection' } })],
      }),
    ],
  })

  set(context, 'view.selection', view)
  context.layout.find('#selection')?.append(view)
}
