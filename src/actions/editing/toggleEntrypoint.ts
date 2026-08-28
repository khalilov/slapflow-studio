import { type Action } from 'slapflow'
import { findNode } from '../../graph/ops'
import { mutate } from '../../helpers/mutate'
import { type EditorState } from '../../types'

export const toggleEntrypoint: Action<EditorState> = ({ context, props }) => {
  const id = props.id as string
  const entrypointName = props.entrypointName as string

  mutate(context, (state) => {
    const node = findNode(state.graph, id)

    if (node) {
      const index = node.entrypointNames.indexOf(entrypointName)

      if (index >= 0) {
        node.entrypointNames.splice(index, 1)
      } else {
        node.entrypointNames.push(entrypointName)
      }
    }
  })
}
