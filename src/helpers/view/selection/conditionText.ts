import { type GraphConfig } from '~/shared/types'
import { text } from './text'

export const conditionText = (config: GraphConfig, when: unknown): string => {
  const { guards } = config

  if (Array.isArray(when) && when[0] === 'guard' && typeof when[1] === 'string') {
    const expression = guards?.[when[1]]

    return expression === undefined ? when[1] : `${when[1]} → ${JSON.stringify(expression)}`
  }
  return text(when)
}
