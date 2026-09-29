import { type App } from 'loomel'
import { locale } from '~/helpers/locale'
import { type ActionInfo, type GraphConfig } from '~/shared/types'
import { badgeField } from './badgeField'
import { codeBlock } from './codeBlock'
import { conditionText } from './conditionText'
import { field } from './field'
import { nextTarget } from './nextTarget'

export const strategyPanel = (config: GraphConfig, actions: Record<string, ActionInfo>, id: string): App[] => {
  const { strategies } = config
  const strategy = strategies[id]

  if (!strategy) {
    return [field('strategy', locale('selection.strategy-missing'))]
  }
  const { description, fn, mode, props, tags, terminal, then, when } = strategy
  const fields: App[] = [field('id', id), field('fn', fn)]

  if (terminal !== undefined) {
    fields.push(field('terminal', terminal))
  }
  if (tags) {
    fields.push(field('tags', tags.join(', ')))
  }
  if (description) {
    fields.push(field('description', description))
  }
  if (when !== undefined) {
    fields.push(field('when', conditionText(config, when)))
  }
  if (props) {
    fields.push(field('props', props))
  }
  fields.push(field('mode', mode ?? 'sequence (default)'))
  if (then) {
    fields.push(badgeField('then', then.map(nextTarget), mode ?? 'sequence'))
  }
  if (strategy.catch) {
    fields.push(badgeField('catch', strategy.catch.map(nextTarget)))
  }
  fields.push(codeBlock(actions[fn]))
  return fields
}
