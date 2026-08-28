import { type Action } from 'slapflow'
import { addNode as addNodeToGraph, findNode } from '../../graph/ops'
import { mutate } from '../../helpers/mutate'
import { type EditorState } from '../../types'

export const addNode: Action<EditorState> = ({ context }) => {
  mutate(context, (state) => {
    let id = 'strategy'
    let counter = 1

    while (findNode(state.graph, id)) {
      id = `strategy${counter}`
      counter += 1
    }
    addNodeToGraph(state.graph, id, { fn: 'core.noop' })
    state.selection = { type: 'node', id }
  })
}
