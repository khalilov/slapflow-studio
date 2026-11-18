import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { cn } from '~/helpers/cn'
import { handleWithoutEntryChange } from '~/helpers/handleWithoutEntryChange'
import { locale } from '~/helpers/locale'
import { type Context } from '~/types'

export const viewActions: Action<Context> = ({ context }) => {
  const { layout, showWithoutEntry } = context
  const checkbox = html('input', {
    props: { type: 'checkbox', checked: showWithoutEntry === true },
    on: { change: handleWithoutEntryChange(context) },
  })
  const view = html('section', {
    props: { className: cn(['panel.base', 'panel._actions']) },
    children: [
      html('label', {
        props: { className: cn(['checkbox']) },
        children: [checkbox, html('span').text(locale('actions.withoutEntry'))],
      }),
    ],
  })

  set(context, 'view.actions', view)
  layout.find('#actions')?.append(view)
}
