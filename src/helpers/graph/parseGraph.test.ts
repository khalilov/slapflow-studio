import { expect, test } from 'bun:test'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { type GraphConfig } from '~/shared/types'

const config = {
  entrypoints: { start: 'a' },
  strategies: {
    a: { fn: 'run', then: ['b'] },
    b: { fn: 'run', then: ['c'] },
    c: { fn: 'run', then: ['a'] },
  },
} as unknown as GraphConfig

test('parseGraph assigns nanoid ids with captions and a transitive cache', () => {
  const model = parseGraph(config, {})
  const byCaption = (caption: string) => model.nodes.find((node) => node.caption === caption)!
  const a = byCaption('a')
  const b = byCaption('b')
  const c = byCaption('c')

  expect(a.id).toHaveLength(10)
  expect(a.caption).toBe('a')
  expect(model.edges.find((edge) => edge.from === a.id && edge.kind === 'then')!.to).toBe(b.id)

  const cache = model.cache.nodes[a.id]
  expect(new Set(cache.children)).toEqual(new Set([b.id, c.id]))
  expect(cache.children).not.toContain(a.id)
  expect(cache.parents).toContain(c.id)
})
