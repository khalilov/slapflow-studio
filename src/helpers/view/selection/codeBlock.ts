import { html, type App } from 'loomel'
import { cn } from '~/helpers/cn'
import { locale } from '~/helpers/locale'
import { type ActionInfo } from '~/shared/types'
import { field } from './field'

export const codeBlock = (info?: ActionInfo): App => {
  if (!info) {
    return field('code', locale('selection.action-missing'))
  }
  const { builtin, code, file, fn } = info

  if (builtin) {
    return field('code', `${fn} — ${locale('selection.builtin')}`)
  }
  return html('div', {
    props: { className: cn(['field.base']) },
    children: [
      html('div', { props: { className: cn(['field.label']) } }).text(`code · ${fn}`),
      ...(file ? [html('div', { props: { className: cn(['field.value']) } }).text(file)] : []),
      html('textarea', {
        props: { className: cn(['code']), spellcheck: false, value: code ?? '', rows: 20 },
      }),
    ],
  })
}
