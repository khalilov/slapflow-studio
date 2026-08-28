import { listEntrypoints } from '../graph/ops'
import { parseGraph } from '../graph/serialize'
import { type EditorState, type Project } from '../types'
import { freshPointer } from './freshPointer'

export const loadProject = (state: EditorState, project: Project): void => {
  state.graph = parseGraph(project.config, project.layout)
  state.selection = null
  state.runPath = null
  state.runOutcome = null
  state.pointer = freshPointer()
  state.history.past.length = 0
  state.history.future.length = 0
  state.selectedEntrypoint = listEntrypoints(state.graph)[0] ?? ''
  state.needsRender = true
}
