import { type Action } from 'slapflow'
import { type EditorState } from '../types'
import { addNode } from './editing/addNode'
import { autoLayout } from './editing/autoLayout'
import { removeSelected } from './editing/removeSelected'
import { renameNode } from './editing/renameNode'
import { toggleEntrypoint } from './editing/toggleEntrypoint'
import { updateEdge } from './editing/updateEdge'
import { updateNode } from './editing/updateNode'
import { redo } from './history/redo'
import { undo } from './history/undo'
import { endLink } from './navigation/endLink'
import { endMove } from './navigation/endMove'
import { hitTest } from './navigation/hitTest'
import { keydown } from './navigation/keydown'
import { moveNode } from './navigation/moveNode'
import { pan } from './navigation/pan'
import { resetPointer } from './navigation/resetPointer'
import { startEdge } from './navigation/startEdge'
import { startLink } from './navigation/startLink'
import { startMove } from './navigation/startMove'
import { startPan } from './navigation/startPan'
import { updateLink } from './navigation/updateLink'
import { zoom } from './navigation/zoom'
import { exportConfig } from './project/exportConfig'
import { newProject } from './project/newProject'
import { openProject } from './project/openProject'
import { saveProject } from './project/saveProject'
import { selectDemo } from './project/selectDemo'
import { runPrototype } from './run/runPrototype'
import { selectEntrypoint } from './ui/selectEntrypoint'
import { setRunInput } from './ui/setRunInput'

const editorActions: Record<string, Action<EditorState>> = {
  'editor.hitTest': hitTest,
  'editor.startPan': startPan,
  'editor.startMove': startMove,
  'editor.startLink': startLink,
  'editor.startEdge': startEdge,
  'editor.pan': pan,
  'editor.moveNode': moveNode,
  'editor.updateLink': updateLink,
  'editor.endMove': endMove,
  'editor.endLink': endLink,
  'editor.resetPointer': resetPointer,
  'editor.zoom': zoom,
  'editor.keydown': keydown,
  'editor.addNode': addNode,
  'editor.removeSelected': removeSelected,
  'editor.autoLayout': autoLayout,
  'editor.updateNode': updateNode,
  'editor.renameNode': renameNode,
  'editor.toggleEntrypoint': toggleEntrypoint,
  'editor.updateEdge': updateEdge,
  'editor.newProject': newProject,
  'editor.openProject': openProject,
  'editor.saveProject': saveProject,
  'editor.exportConfig': exportConfig,
  'editor.selectDemo': selectDemo,
  'editor.undo': undo,
  'editor.redo': redo,
  'editor.runPrototype': runPrototype,
  'editor.selectEntrypoint': selectEntrypoint,
  'editor.setRunInput': setRunInput,
}

export default editorActions
