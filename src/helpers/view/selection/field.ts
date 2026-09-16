import { html, type App } from 'loomel'
import { cn } from '~/helpers/cn'
import { text } from './text'

export const field = (label: string, value: unknown): App =>
  html('div', {
    props: { className: cn(['field.base']) },
    children: [
      html('div', { props: { className: cn(['field.label']) } }).text(label),
      html('div', { props: { className: cn(['field.value']) } }).text(text(value)),
    ],
  })
