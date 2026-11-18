import { type Next } from 'slapflow'
import { type GraphConfig } from '~/shared/types'
import { conditionText } from './conditionText'

export const transitionCondition = (config: GraphConfig, item: Next): string | undefined => {
  const expression = typeof item === 'string' ? undefined : item.when

  if (expression === undefined) {
    return undefined
  }
  return conditionText(config, expression)
}
