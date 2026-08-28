import { type Action } from 'slapflow'
import { findNode } from '../../graph/ops'
import { applyPatch } from '../../helpers/applyPatch'
import { mutate } from '../../helpers/mutate'
import { type EditorState } from '../../types'

export const updateNode: Action<EditorState> = ({ context, props }) => {
  const id = props.id as string
  const patch = props.patch as Record<string, unknown>

  mutate(context, (state) => {
    const node = findNode(state.graph, id)

    if (node) {
      applyPatch(node.strategy as unknown as Record<string, unknown>, patch)
    }
  })
}
