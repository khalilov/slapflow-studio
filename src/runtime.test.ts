import { expect, test } from 'bun:test'
import { createFlow, createPubSub, type Config } from 'slapflow'
import ACTIONS from '~/actions/index'
import RUNTIME from '~/runtime.json'
import { type Context, type EditorBusEvents } from '~/types'

test('runtime graph passes slapflow validation', () => {
  const bus = createPubSub<EditorBusEvents>()
  const context = { bus } as unknown as Context
  const config = { ...RUNTIME, events: {} } as unknown as Config
  const flow = createFlow<Context, unknown, EditorBusEvents>({ actions: ACTIONS, config }, { context, bus })
  const { validation } = flow.start()

  flow.stop()
  expect(validation.ok).toBe(true)
})
