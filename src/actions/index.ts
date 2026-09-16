import { createLayout } from './create/createLayout'
import { createViewActions } from './create/createViewActions'
import { createViewFile } from './create/createViewFile'
import { createViewGraph } from './create/createViewGraph'
import { createViewRun } from './create/createViewRun'
import { createViewSelection } from './create/createViewSelection'
import { commandSubmit } from './commandSubmit'
import { buildTree } from './graph/buildTree'
import { panEnd } from './graph/panEnd'
import { panMove } from './graph/panMove'
import { panStart } from './graph/panStart'
import { renderEdges } from './graph/renderEdges'
import { renderLabels } from './graph/renderLabels'
import { renderNodes } from './graph/renderNodes'
import { updateTransform } from './graph/updateTransform'
import { zoomGraph } from './graph/zoomGraph'
import { projectNew } from './file/projectNew'
import { projectOpen } from './file/projectOpen'
import { projectExport } from './file/projectExport'
import { loadProject } from './project/loadProject'
import { clearSelection } from './selection/clearSelection'
import { renderSelection } from './selection/renderSelection'

export default {
  createLayout,
  createViewFile,
  createViewActions,
  createViewRun,
  createViewSelection,
  createViewGraph,
  commandSubmit,
  buildTree,
  renderNodes,
  renderEdges,
  renderLabels,
  updateTransform,
  panStart,
  panMove,
  panEnd,
  zoomGraph,
  'file.new': projectNew,
  'file.open': projectOpen,
  'file.export': projectExport,
  loadProject,
  renderSelection,
  clearSelection,
}
