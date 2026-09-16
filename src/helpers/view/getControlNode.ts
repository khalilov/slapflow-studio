import { html } from 'loomel'
import { cn } from '~/helpers/cn'
import { locale } from '~/helpers/locale'
import { type Control } from '~/types'

export const getControlNode = (control: Control, file: ReturnType<typeof html>): ReturnType<typeof html> => {
  if (control.kind === 'command') {
    const { action, caption, disabled } = control

    return html('button', {
      props: { className: cn(['button']), dataset: { kind: control.kind, action }, disabled },
    }).text(locale(caption))
  }

  if (control.kind === 'open') {
    const { caption } = control

    return html('button', {
      props: { className: cn(['button']), dataset: { kind: control.kind } },
      on: { click: () => file.node.click() },
    }).text(locale(caption))
  }

  return file
}
