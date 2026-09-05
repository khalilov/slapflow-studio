import { createFlow, createPubSub, type Config } from 'slapflow'
import RUNTIME from '~/runtime.json'
import ACTIONS from './actions'
import { createEditorState } from './helpers/createEditorState'
import { withDomInputs } from './helpers/input'

const state = createEditorState()
const bus = createPubSub()
const context = { ...state, bus, camera: { x: 40, y: 150, zoom: 1 } }

const flow = createFlow<any, any, any>(
  {
    actions: ACTIONS,
    events: withDomInputs(RUNTIME.events ?? {}),
    config: RUNTIME as unknown as Config,
  },
  { context, bus }
)

flow.start()
flow.runner.run('mount', context)
