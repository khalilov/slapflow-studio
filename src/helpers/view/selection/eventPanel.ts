import { type App } from 'loomel'
import { locale } from '~/helpers/locale'
import { type GraphConfig } from '~/shared/types'
import { field } from './field'

export const eventPanel = (config: GraphConfig, binding: string): App[] => {
  const { events } = config
  const ref = events?.[binding]

  if (!ref) {
    return [field('event', locale('selection.event-missing'))]
  }
  const { entrypoint, options } = ref

  return [field('binding', binding), field('entrypoint', entrypoint), field('options', options ?? {})]
}
