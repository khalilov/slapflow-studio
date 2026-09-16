import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { cn } from '~/helpers/cn'
import { locale } from '~/helpers/locale'
import { type Context } from '~/types'

export const createViewSelection: Action<Context> = ({ context }) => {
  const { layout } = context
  const view = html('section', {
    props: { className: cn(['panel.base', 'panel._selection']) },
    children: [
      html('div', {
        props: { className: cn(['section']) },
        children: [html('h2').text(locale('selection.title'))],
      }),
    ],
  })

  set(context, 'view.selection', view)
  layout.find('#selection')?.append(view)
}
