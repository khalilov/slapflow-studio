import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { cn } from '~/helpers/cn'
import { locale } from '~/helpers/locale'
import { type Context } from '~/types'

type Control = { action: string; caption: string }

export const createViewActions: Action<Context> = ({ context }) => {
  const { layout } = context
  const controls: Control[] = [
    { action: 'editor.layout', caption: 'actions.layout' },
    { action: 'editor.add', caption: 'actions.add' },
    { action: 'editor.undo', caption: 'actions.undo' },
    { action: 'editor.redo', caption: 'actions.redo' },
  ]

  const view = html('section', {
    props: { className: cn(['panel.base', 'panel._actions']) },
    children: [
      html('div', {
        props: { className: cn(['row']) },
        children: controls.map(({ action, caption }) =>
          html('button', {
            props: { className: cn(['button']), dataset: { kind: 'command', action } },
          }).text(locale(caption))
        ),
      }),
    ],
  })

  set(context, 'view.actions', view)
  layout.find('#actions')?.append(view)
}
