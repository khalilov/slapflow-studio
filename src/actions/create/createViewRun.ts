import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { cn } from '~/helpers/cn'
import { locale } from '~/helpers/locale'
import { type Context } from '~/types'

export const createViewRun: Action<Context> = ({ context }) => {
  const { layout } = context
  const view = html('section', {
    props: { className: cn(['panel.base', 'panel._run']) },
    children: [
      html('div', {
        props: { className: cn(['section']) },
        children: [html('h2').text(locale('run.title')), html('div').text(locale('run.empty'))],
      }),
    ],
  })

  set(context, 'view.run', view)
  layout.find('#run')?.append(view)
}
