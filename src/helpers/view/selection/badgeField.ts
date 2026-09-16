import { html, type App } from 'loomel'
import { cn } from '~/helpers/cn'
import { badge } from './badge'

export const badgeField = (label: string, items: string[], mode?: string): App =>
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
        props: { className: cn(['badge.row']) },
        children: items.filter(Boolean).map(badge),
      }),
    ],
  })
