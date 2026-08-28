import { type Action } from 'slapflow'
import { autoLayout as autoLayoutGraph } from '../../graph/layout'
import { mutate } from '../../helpers/mutate'
import { type EditorState } from '../../types'

export const autoLayout: Action<EditorState> = ({ context }) => {
  mutate(context, (state) => autoLayoutGraph(state.graph))
}
