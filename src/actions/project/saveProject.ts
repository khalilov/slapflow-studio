import { type Action } from 'slapflow'
import { download } from '../../helpers/download'
import { toProject } from '../../helpers/toProject'
import { type EditorState } from '../../types'

export const saveProject: Action<EditorState> = ({ context }) => {
  download('cfb-prototype.json', toProject(context))
}
