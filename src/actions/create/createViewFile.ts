import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { cn } from '~/helpers/cn'
import { handleFileChange } from '~/helpers/handleFileChange'
import { getControlNode } from '~/helpers/view/getControlNode'
import { type Context, type Control } from '~/types'

export const createViewFile: Action<Context> = ({ context }) => {
  const { layout } = context
  const controls: Control[] = [
    { kind: 'command', action: 'file.new', caption: 'file.new' },
    { kind: 'open', caption: 'file.open' },
    { kind: 'command', action: 'file.export', caption: 'file.export' },
    { kind: 'command', action: 'file.refresh', caption: 'file.refresh' },
    { kind: 'command', action: 'file.run', caption: 'file.run', disabled: true },
    { kind: 'file' },
  ]
  const file = html('input', {
    props: { id: 'file-input', type: 'file', accept: 'application/json,.json', className: cn(['hidden']) },
    on: { change: handleFileChange(context) },
  })
  const view = html('section', {
    props: { className: cn(['panel.base', 'panel._file']) },
    children: [
      html('div', {
        props: { className: cn(['row']) },
        children: controls.map((control) => getControlNode(control, file)),
      }),
    ],
  })

  set(context, 'view.file', view)
  layout.find('#file')?.append(view)
}
