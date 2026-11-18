import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { type Context } from '~/types'

export const clear: Action<Context> = ({ context }) => {
  const { selectedNodeId, tree } = context

  set(context, 'selectedNodeId', undefined)
  set(context, 'selected', undefined)

  if (tree && selectedNodeId) {
    tree.invalidateNode(selectedNodeId)
  }
}
