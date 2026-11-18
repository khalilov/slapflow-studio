import { notify as commandNotify } from './command/notify'
import { submit as commandSubmit } from './command/submit'
import { layout as createLayout } from './create/layout'
import { viewActions as createViewActions } from './create/viewActions'
import { viewFile as createViewFile } from './create/viewFile'
import { viewGraph as createViewGraph } from './create/viewGraph'
import { viewRun as createViewRun } from './create/viewRun'
import { viewSelection as createViewSelection } from './create/viewSelection'
import { exportProject as fileExport } from './file/export'
import { newProject as fileNew } from './file/new'
import { openProject as fileOpen } from './file/open'
import { buildTree as graphBuildTree } from './graph/buildTree'
import { highlight as graphHighlight } from './graph/highlight'
import { end as graphPanEnd } from './graph/pan/end'
import { move as graphPanMove } from './graph/pan/move'
import { start as graphPanStart } from './graph/pan/start'
import { edges as graphRenderEdges } from './graph/render/edges'
import { labels as graphRenderLabels } from './graph/render/labels'
import { nodes as graphRenderNodes } from './graph/render/nodes'
import { updateTransform as graphUpdateTransform } from './graph/updateTransform'
import { withoutEntry as graphWithoutEntry } from './graph/withoutEntry'
import { zoom as graphZoom } from './graph/zoom'
import { load as projectLoad } from './project/load'
import { clear as selectionClear } from './selection/clear'
import { render as selectionRender } from './selection/render'

export default {
  createLayout,
  createViewFile,
  createViewActions,
  createViewRun,
  createViewSelection,
  createViewGraph,
  commandSubmit,
  'command.notify': commandNotify,
  graphBuildTree,
  graphHighlight,
  graphRenderNodes,
  graphRenderEdges,
  graphRenderLabels,
  graphUpdateTransform,
  graphWithoutEntry,
  graphPanStart,
  graphPanMove,
  graphPanEnd,
  graphZoom,
  'file.new': fileNew,
  'file.open': fileOpen,
  'file.export': fileExport,
  projectLoad,
  selectionRender,
  selectionClear,
}
