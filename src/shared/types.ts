import { type Config } from 'slapflow'

export type BusBinding = {
  entrypoint: string
  options?: Record<string, unknown>
}

export type GraphConfig = Config & { events?: Record<string, BusBinding> }

export type NodeKind = 'event' | 'entrypoint' | 'strategy'

export type ActionInfo = {
  fn: string
  builtin: boolean
  identifier?: string
  file?: string
  code?: string
}

export type Project = {
  workspace: string
  runtimePath: string
  actionsDir: string
  revision: string
  config: GraphConfig
  actions: Record<string, ActionInfo>
}
