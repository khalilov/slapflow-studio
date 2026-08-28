import { parseGraph } from '../graph/serialize'
import { type EditorState } from '../types'
import { freshPointer } from './freshPointer'

export const createEditorState = (): EditorState => ({
  graph: parseGraph({ strategies: {} }, {}),
  selection: null,
  runPath: null,
  runOutcome: null,
  selectedEntrypoint: '',
  runInput: '{}',
  view: { x: 40, y: 150, zoom: 1 },
  pointer: freshPointer(),
  history: { past: [], future: [] },
  needsRender: false,
})
