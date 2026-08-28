import { type Action } from 'slapflow'
import { loadProject } from '../../helpers/loadProject'
import { type EditorState, type Project } from '../../types'

export const openProject: Action<EditorState> = ({ context, props }) => {
  loadProject(context, props.project as Project)
}
