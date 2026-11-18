import { html, type App } from 'loomel'
import { type Next } from 'slapflow'
import { cn } from '~/helpers/cn'
import { type GraphConfig } from '~/shared/types'
import { transitionRow } from './transitionRow'

export const transitionsField = (label: string, list: Next[], config: GraphConfig, mode?: string): App =>
  html('div', {
    props: { className: cn(['field.base']) },
    children: [
      html('div', {
        props: { className: cn(['field.label']) },
        children: [
          label,
          ...(mode ? [html('span', { props: { className: cn(['badge.base', 'badge._mode']) } }).text(mode)] : []),
        ],
      }),
      html('div', {
        props: { className: cn(['transition.list']) },
        children: list.map((item) => transitionRow(config, item)),
      }),
    ],
  })
