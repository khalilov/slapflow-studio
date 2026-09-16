import { homedir } from 'node:os'
import { isAbsolute, resolve } from 'node:path'

export type ServerConfig = {
  workspace: string
  runtime: string
  actions: string
  port: number
}

const expandHome = (value: string): string =>
  value.startsWith('~') ? resolve(homedir(), value.replace(/^~[/\\]?/, '')) : value

const resolvePath = (base: string, value: string): string => {
  const expanded = expandHome(value)

  return isAbsolute(expanded) ? expanded : resolve(base, expanded)
}

const readFlags = (argv: string[]): Map<string, string> => {
  const flags = new Map<string, string>()

  for (const arg of argv) {
    const match = /^--([^=]+)=(.*)$/.exec(arg)

    if (match) {
      flags.set(match[1], match[2])
    }
  }
  return flags
}

export const parseArgs = (argv: string[]): ServerConfig => {
  const flags = readFlags(argv)
  const workspace = resolve(expandHome(flags.get('workspace') ?? '.'))
  const runtime = resolvePath(workspace, flags.get('runtime') ?? './src/runtime.json')
  const actions = resolvePath(workspace, flags.get('actions') ?? './src/actions')
  const port = Number(flags.get('port') ?? process.env.PORT ?? 5173)

  if (!Number.isSafeInteger(port) || port < 1 || port > 65_535) {
    throw new Error('PORT должен быть корректным TCP-портом')
  }
  return { workspace, runtime, actions, port }
}
