import { html } from 'loomel'
import { type Action } from 'slapflow'
import { cn } from '~/helpers/cn'
import { locale } from '~/helpers/locale'
import { selectedPanel } from '~/helpers/view/selection/selectedPanel'
import { type Context } from '~/types'

export const renderSelection: Action<Context> = ({ context }) => {
  const { config, project, selected, view } = context
  const { selection } = view

  if (selection) {
    if (config && selected) {
      const { kind, ref } = selected
      const actions = project?.actions ?? {}
      const fields = selectedPanel(kind, ref, config, actions)

      selection.replace(
        html('div', {
          props: { className: cn(['panel.head']) },
          children: [
            html('h2').text(`${locale('selection.title')} · ${kind}`),
            html('button', {
              props: { className: cn(['close']), dataset: { kind: 'command', action: 'selection.clear' } },
            }).text('x'),
          ],
        }),
        html('div', { props: { className: cn(['section']) }, children: fields })
      )
    } else {
      selection.replace(
        html('div', {
          props: { className: cn(['section']) },
          children: [
            html('h2').text(locale('selection.title')),
            html('div', { props: { className: cn(['muted']) } }).text(locale('selection.empty')),
          ],
        })
      )
    }
  }
}
