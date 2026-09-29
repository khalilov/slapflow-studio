import { type Mode, type Strategy } from 'slapflow'
import { conditionLabel } from './conditionLabel'

export type NodeMeta = {
  when?: string
  mode: Mode
  props?: number
}

export const nodeMeta = (strategy: Strategy): NodeMeta => {
  const { mode, props, when } = strategy

  return {
    ...(when !== undefined ? { when: conditionLabel(when) } : {}),
    mode: mode ?? 'sequence',
    ...(props ? { props: Object.keys(props).length } : {}),
  }
}
