import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { type Context } from '~/types'

export const clearSelection: Action<Context> = ({ context }) => {
  const { selectedNodeId, tree } = context
  const selected = selectedNodeId && tree ? tree.nodes[selectedNodeId] : undefined

  set(context, 'selectedNodeId', undefined)
  set(context, 'selected', undefined)

  selected?.update?.()
}
