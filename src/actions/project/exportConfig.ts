import { type Action } from 'slapflow'
import { serializeGraph } from '../../graph/serialize'
import { download } from '../../helpers/download'
import { type EditorState } from '../../types'

export const exportConfig: Action<EditorState> = ({ context }) => {
  download('cfb-config.json', serializeGraph(context.graph))
}
