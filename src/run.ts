import { createActionsRegistry, createConditionsRegistry, createFlow, type Config } from 'slapflow'
import { toObject } from './helpers/toObject'
import { type RunOutcome } from './types'

export const runPrototype = async (config: Config, entrypoint: string, input: unknown): Promise<RunOutcome> => {
  const runner = createFlow<Record<string, unknown>>({ config }, { context: {} }).runner
  runner.registerActions(Object.fromEntries(createActionsRegistry<Record<string, unknown>, unknown>()))
  runner.registerConditions(Object.fromEntries(createConditionsRegistry<Record<string, unknown>>()))
  const validation = runner.loadConfig(config)

  try {
    const result = await runner.run(entrypoint, {}, toObject(input))
    return { validation, result }
  } catch (error) {
    return { validation, error }
  }
}
