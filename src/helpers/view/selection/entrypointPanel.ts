import { type App } from 'loomel'
import { locale } from '~/helpers/locale'
import { type GraphConfig } from '~/shared/types'
import { field } from './field'

export const entrypointPanel = (config: GraphConfig, name: string): App[] => {
  const { entrypoints } = config
  const target = entrypoints?.[name]

  return [field('name', name), field('target', target ?? locale('selection.target-missing'))]
}
