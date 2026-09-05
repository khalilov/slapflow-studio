import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { type Context } from '~/types'

export const createViewRun: Action<Context> = ({ context }) => {
  const view = html('section', {
    props: { className: 'panel run-view' },
    children: [
      html('div', {
        props: { className: 'section' },
        children: [
          html('h2', { props: { textContent: 'Trace' } }),
          html('div', { props: { textContent: 'no run yet' } }),
        ],
      }),
    ],
  })

  set(context, 'view.run', view)
  context.layout.find('#run')?.append(view)
}
