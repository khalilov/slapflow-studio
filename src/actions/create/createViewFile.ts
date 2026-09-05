import { html } from 'loomel'
import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { handleFileChange } from '~/helpers/handleFileChange'
import { locale } from '~/helpers/locale'
import { type Context } from '~/types'

type Control =
  | { kind: 'command'; action: string; caption: string; disabled?: boolean }
  | { kind: 'open'; caption: string }
  | { kind: 'file' }

const getControlNode = (control: Control, file: ReturnType<typeof html>): ReturnType<typeof html> => {
  if (control.kind === 'command') {
    return html('button', {
      props: {
        className: 'button',
        dataset: { type: 'command', action: control.action },
        textContent: locale(control.caption),
        disabled: control.disabled,
      },
    })
  }

  if (control.kind === 'open') {
    return html('button', {
      props: { className: 'button', textContent: locale(control.caption) },
      on: { click: () => file.node.click() },
    })
  }

  return file
}

export const createViewFile: Action<Context> = ({ context }) => {
  const controls: Control[] = [
    { kind: 'command', action: 'file.new', caption: 'file.new' },
    { kind: 'open', caption: 'file.open' },
    { kind: 'command', action: 'file.export', caption: 'file.export' },
    { kind: 'command', action: 'file.run', caption: 'file.run', disabled: true },
    { kind: 'file' },
  ]
  const file = html('input', {
    props: { id: 'file-input', type: 'file', accept: 'application/json,.json', className: 'hidden' },
    on: { change: handleFileChange(context) },
  })
  const view = html('section', {
    props: { className: 'panel file-view' },
    children: [
      html('div', { props: { className: 'row' }, children: controls.map((control) => getControlNode(control, file)) }),
    ],
  })

  set(context, 'view.file', view)
  context.layout.find('#file')?.append(view)
}
