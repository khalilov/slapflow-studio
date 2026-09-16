import { BUILTIN_ACTION_NAMES } from 'slapflow'
import { type ActionInfo, type Project } from '~/shared/types'
import { type ServerConfig } from './args'
import { parseActions } from './parseActions'
import { readRuntime } from './readRuntime'

export type Snapshot = Map<string, string>

export type BuildResult = {
  project: Project
  snapshot: Snapshot
}

export const buildProject = async (config: ServerConfig): Promise<BuildResult> => {
  const { runtime, text } = await readRuntime(config.runtime)
  const parsed = await parseActions(config.actions)
  const actions: Record<string, ActionInfo> = {}
  const snapshot: Snapshot = new Map([[config.runtime, text]])
  const hasher = new Bun.CryptoHasher('sha1')

  hasher.update(text)
  for (const fn of new Set(Object.values(runtime.strategies).map((strategy) => strategy.fn))) {
    const info: ActionInfo = parsed[fn] ?? { fn, builtin: false }

    info.fn = fn
    info.builtin = BUILTIN_ACTION_NAMES.has(fn)
    actions[fn] = info
    if (info.code !== undefined) {
      hasher.update(info.code)
      if (info.file) {
        snapshot.set(info.file, info.code)
      }
    }
  }

  const project: Project = {
    workspace: config.workspace,
    runtimePath: config.runtime,
    actionsDir: config.actions,
    revision: hasher.digest('hex'),
    config: runtime,
    actions,
  }
  return { project, snapshot }
}
