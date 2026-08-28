import { type Action } from 'slapflow'
import { renameNode as renameNodeInGraph } from '../../graph/ops'
import { mutate } from '../../helpers/mutate'
import { type EditorState } from '../../types'

export const renameNode: Action<EditorState> = ({ context, props }) => {
  const from = props.from as string
  const to = props.to as string

  mutate(context, (state) => {
    renameNodeInGraph(state.graph, from, to)
    state.selection = { type: 'node', id: to }
  })
}
