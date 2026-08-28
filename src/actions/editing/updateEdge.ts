import { type Action, type ConditionExpression, type Props } from 'slapflow'
import { findEdge } from '../../graph/ops'
import { mutate } from '../../helpers/mutate'
import { type EditorState } from '../../types'

export const updateEdge: Action<EditorState> = ({ context, props }) => {
  const id = props.id as string
  const patch = props.patch as { when?: unknown; props?: unknown }

  mutate(context, (state) => {
    const edge = findEdge(state.graph, id)

    if (edge) {
      if (patch.when === undefined) {
        delete edge.when
      } else {
        edge.when = patch.when as ConditionExpression
      }
      if (patch.props === undefined) {
        delete edge.props
      } else {
        edge.props = patch.props as Props
      }
    }
  })
}
