import { type GraphConfig } from '~/shared/types'

export const readRuntime = async (path: string): Promise<{ runtime: GraphConfig; text: string }> => {
  const text = await Bun.file(path).text()
  const parsed: unknown = JSON.parse(text)

  if (!parsed || typeof parsed !== 'object' || typeof (parsed as GraphConfig).strategies !== 'object') {
    throw new Error(`runtime.json: отсутствует объект strategies (${path})`)
  }
  return { runtime: parsed as GraphConfig, text }
}
