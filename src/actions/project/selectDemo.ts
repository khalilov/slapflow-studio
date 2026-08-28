import { type Action } from 'slapflow'
import { autoLayout as autoLayoutGraph } from '../../graph/layout'
import { loadProject } from '../../helpers/loadProject'
import { type EditorState } from '../../types'
import { DEMOS } from '../../variables'

export const selectDemo: Action<EditorState> = ({ context, props }) => {
  const demo = DEMOS[props.id as string]

  if (demo) {
    loadProject(context, { config: demo.config, layout: {} })
    autoLayoutGraph(context.graph)
  }
}
