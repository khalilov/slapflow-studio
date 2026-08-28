import { type Action } from 'slapflow'
import { loadProject } from '../../helpers/loadProject'
import { type EditorState } from '../../types'

export const newProject: Action<EditorState> = ({ context }) => {
  loadProject(context, { config: { strategies: {} }, layout: {} })
}
