import { expect, test } from 'bun:test'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { serializeGraph } from '~/helpers/graph/serializeGraph'
import { type GraphConfig } from '~/shared/types'

const config = {
  entrypoints: { start: 'a' },
  strategies: {
    a: { fn: 'run', then: ['b'] },
    b: { fn: 'run' },
  },
  events: {
    '[bus] editor.command': { entrypoint: 'start' },
  },
} as unknown as GraphConfig

test('serializeGraph keeps entrypoints and bindings after a round trip', () => {
  const serialized = serializeGraph(parseGraph(config, {}))

  expect(serialized.entrypoints).toEqual({ start: 'a' })
  expect(serialized.strategies.a.then).toEqual(['b'])
  expect(serialized.events).toEqual(config.events)
})
