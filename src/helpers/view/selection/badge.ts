import { html, type App } from 'loomel'
import { cn } from '~/helpers/cn'

export const badge = (value: string): App => html('span', { props: { className: cn(['badge.base']) } }).text(value)
