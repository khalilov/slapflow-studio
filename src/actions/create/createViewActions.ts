import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { locale } from '~/helpers/locale'
import { type Context } from '~/types'

type Control = { action: string; caption: string }

export const createViewActions: Action<Context> = ({ context }) => {
  const controls: Control[] = [
    { action: 'editor.layout', caption: 'actions.layout' },
    { action: 'editor.add', caption: 'actions.add' },
    { action: 'editor.undo', caption: 'actions.undo' },
    { action: 'editor.redo', caption: 'actions.redo' },
  ]

  const view = html('section', {
    props: { className: 'panel actions-view' },
    children: [
      html('div', {
        props: { className: 'row' },
        children: controls.map(({ action, caption }) =>
          html('button', {
            props: { className: 'button', dataset: { type: 'command', action }, textContent: locale(caption) },
          })
        ),
      }),
    ],
  })

  set(context, 'view.actions', view)
  context.layout.find('#actions')?.append(view)
}
