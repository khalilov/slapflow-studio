import { type App } from 'loomel'
import { type ActionInfo, type GraphConfig, type NodeKind } from '~/shared/types'
import { entrypointPanel } from './entrypointPanel'
import { eventPanel } from './eventPanel'
import { strategyPanel } from './strategyPanel'

export const selectedPanel = (
  kind: NodeKind,
  ref: string,
  config: GraphConfig,
  actions: Record<string, ActionInfo>
): App[] => {
  if (kind === 'event') {
    return eventPanel(config, ref)
  }
  if (kind === 'entrypoint') {
    return entrypointPanel(config, ref)
  }
  return strategyPanel(config, actions, ref)
}
