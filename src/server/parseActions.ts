import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { type ActionInfo } from '~/shared/types'

const IMPORT_RE = /import\s+(?:type\s+)?\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]/g
const PAIR_RE = /^\s*['"]([^'"]+)['"]\s*:\s*([A-Za-z_$][\w$]*)\s*,?\s*(?:\/\/.*)?$/
const SHORTHAND_RE = /^\s*([A-Za-z_$][\w$]*)\s*,?\s*(?:\/\/.*)?$/
const OBJECT_START_RE = /^(?:export\s+default|(?:export\s+)?const\s+[A-Za-z_$][\w$]*[^=]*=)\s*\{\s*$/

const resolveSpec = (dir: string, spec: string): string | undefined => {
  if (!spec.startsWith('./') && !spec.startsWith('../')) {
    return undefined
  }
  const base = resolve(dir, spec)

  if (existsSync(`${base}.ts`)) {
    return `${base}.ts`
  }
  return existsSync(base) ? base : undefined
}

const collectImports = (source: string, dir: string): Map<string, string> => {
  const imports = new Map<string, string>()

  for (const match of source.matchAll(IMPORT_RE)) {
    const names = match[1]
    const path = resolveSpec(dir, match[2]!)

    if (!path) {
      continue
    }
    for (const raw of names.split(',')) {
      const [identifier, alias] = raw.trim().split(/\s+as\s+/)

      if (identifier) {
        imports.set(alias ?? identifier, path)
      }
    }
  }
  return imports
}

const objectBody = (source: string): string | undefined => {
  const lines = source.split('\n')
  const start = lines.findIndex((line) => OBJECT_START_RE.test(line))

  if (start === -1) {
    return undefined
  }
  const end = lines.findIndex((line, index) => index > start && /^\}\s*;?\s*$/.test(line))

  return end === -1 ? undefined : lines.slice(start + 1, end).join('\n')
}

const parseEntries = (body: string): Array<{ fn: string; identifier: string }> => {
  const entries: Array<{ fn: string; identifier: string }> = []

  for (const line of body.split('\n')) {
    const pair = PAIR_RE.exec(line)

    if (pair) {
      entries.push({ fn: pair[1], identifier: pair[2] })
      continue
    }
    const shorthand = SHORTHAND_RE.exec(line)

    if (shorthand) {
      entries.push({ fn: shorthand[1], identifier: shorthand[1] })
    }
  }
  return entries
}

export const parseActions = async (dir: string): Promise<Record<string, ActionInfo>> => {
  const indexPath = resolve(dir, 'index.ts')
  const actions: Record<string, ActionInfo> = {}

  if (!existsSync(indexPath)) {
    return actions
  }
  const source = await Bun.file(indexPath).text()
  const imports = collectImports(source, dir)
  const body = objectBody(source)

  if (!body) {
    return actions
  }
  for (const { fn, identifier } of parseEntries(body)) {
    const file = imports.get(identifier)
    const info: ActionInfo = { fn, builtin: false, identifier }

    if (file) {
      info.file = file
      info.code = await Bun.file(file).text()
    }
    actions[fn] = info
  }
  return actions
}
