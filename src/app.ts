import { createFlow, createPubSub, type Config } from 'slapflow'
import RUNTIME from '~/runtime.json'
import { type Context, type EditorBusEvents } from '~/types'
import ACTIONS from './actions'
import { captureContext } from './actions/debug/captureContext'
import { createEditorState } from './helpers/createEditorState'
import { withDomInputs } from './helpers/input'

const state = createEditorState()
const bus = createPubSub<EditorBusEvents>()
const context = { ...state, bus, camera: { x: 40, y: 150, zoom: 1 } } as Context

const flow = createFlow<Context, unknown, EditorBusEvents>(
  {
    actions: ACTIONS,
    events: withDomInputs(RUNTIME.events ?? {}),
    config: RUNTIME as unknown as Config,
  },
  { context, bus }
)

captureContext({ context })
bus.on('slapflow.run.*', () => captureContext({ context }))

flow.start()
flow.runner.run('mount', context)
