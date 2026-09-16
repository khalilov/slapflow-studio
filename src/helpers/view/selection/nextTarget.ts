import { type Next } from 'slapflow'

export const nextTarget = (item: Next): string => (typeof item === 'string' ? item : item.strategy)
