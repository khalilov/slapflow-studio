import { html, type App } from 'loomel'
import { type Next } from 'slapflow'
import { cn } from '~/helpers/cn'
import { type GraphConfig } from '~/shared/types'
import { nextTarget } from './nextTarget'
import { transitionCondition } from './transitionCondition'

export const transitionRow = (config: GraphConfig, item: Next): App => {
  const target = nextTarget(item)
  const condition = transitionCondition(config, item)

  return html('div', {
    props: { className: cn(['transition.row']) },
    children: [
      html('span', { props: { className: cn(['badge.base']) } }).text(target),
      ...(condition ? [html('span', { props: { className: cn(['transition.condition']) } }).text(condition)] : []),
    ],
  })
}
