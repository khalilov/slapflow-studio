import { type App } from 'loomel'
import { locale } from '~/helpers/locale'
import { type ActionInfo, type GraphConfig } from '~/shared/types'
import { codeBlock } from './codeBlock'
import { conditionText } from './conditionText'
import { field } from './field'
import { transitionsField } from './transitionsField'

export const strategyPanel = (config: GraphConfig, actions: Record<string, ActionInfo>, id: string): App[] => {
  const { strategies } = config
  const strategy = strategies[id]

  if (!strategy) {
    return [field('strategy', locale('selection.strategy-missing'))]
  }
  const { catch: catchList, description, fn, mode, props, tags, terminal, then, when } = strategy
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
    fields.push(field('when (strategy)', conditionText(config, when)))
  }
  if (props) {
    fields.push(field('props', props))
  }
  fields.push(field('mode', mode ?? 'sequence (default)'))
  if (then?.length) {
    fields.push(transitionsField('then', then, config, mode))
  }
  if (catchList?.length) {
    fields.push(transitionsField('catch', catchList, config))
  }
  fields.push(codeBlock(actions[fn]))
  return fields
}
