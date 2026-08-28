import { type Action } from 'slapflow'
import { removeEdge, removeNode } from '../../graph/ops'
import { mutate } from '../../helpers/mutate'
import { type EditorState } from '../../types'

export const removeSelected: Action<EditorState> = ({ context }) => {
  mutate(context, (state) => {
    if (state.selection?.type === 'node') {
      removeNode(state.graph, state.selection.id)
    } else if (state.selection?.type === 'edge') {
      removeEdge(state.graph, state.selection.id)
    }
    state.selection = null
  })
}
