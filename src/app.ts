import { createFlow, createPubSub, type Config } from 'slapflow'
import runtimeConfig from './runtime.json'
import editorActions from './actions'
import { createEditorState } from './helpers/createEditorState'
import { withDomInputs } from './helpers/input'
import { type EditorBusEvents, type EditorCmd, type EditorState } from './types'
import { ActionsView } from './view/actionsView'
import { FileView } from './view/fileView'
import { GraphView } from './view/graphView'
import { HintView } from './view/hintView'
import { RunView } from './view/runView'
import { SelectionView } from './view/selectionView'

const createEditor = (state: EditorState, render: () => void, root: HTMLElement) => {
  const bus = createPubSub<EditorBusEvents>()
  const behavior = createFlow<EditorState, unknown, EditorBusEvents>(
    {
      actions: editorActions,
      events: withDomInputs(runtimeConfig.events ?? {}, root),
      config: runtimeConfig as unknown as Config,
    },
    {
      context: () => state,
      bus,
    }
  )
  const { validation } = behavior.start()
  if (!validation.ok) {
    console.error('editor runtime config invalid', validation.errors)
  }

  const renderWhenDirty = (): void => {
    if (state.needsRender) {
      state.needsRender = false
      render()
    }
  }

  bus.on('slapflow.run.finished', renderWhenDirty)
  bus.on('slapflow.run.failed', renderWhenDirty)

  const dispatch = (event: EditorCmd): void => {
    bus.emit('editor.command', event)
  }

  return { dispatch, validation }
}

const state = createEditorState()
const view = new GraphView()
new HintView()

let dispatch: (event: EditorCmd) => void
let actionsView: ActionsView
let fileView: FileView
let runView: RunView
let selectionView: SelectionView

const render = (): void => {
  view.render(state)
  if (state.pointer.mode === 'none') {
    actionsView.render()
    fileView.render()
    runView.render()
    selectionView.render()
  }
}

dispatch = createEditor(state, render, view.node).dispatch
actionsView = new ActionsView(state, (event) => dispatch(event))
fileView = new FileView((event) => dispatch(event))
runView = new RunView(state)
selectionView = new SelectionView(state, (event) => dispatch(event))

dispatch({ type: 'cmd', name: 'selectDemo', id: 'checkout' })
