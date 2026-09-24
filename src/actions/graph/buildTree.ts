import { merge, set } from 'objwalk'
import { type Action } from 'slapflow'
import { fitToView } from '~/helpers/graph/fitToView'
import { layoutTree } from '~/helpers/graph/layoutTree'
import { type Context } from '~/types'

export const buildTree: Action<Context> = ({ context }) => {
  const { camera, model, view } = context
  const tree = layoutTree(model)

  set(context, 'tree', tree)
  set(context, 'selectedNodeId', undefined)
  set(context, 'selected', undefined)
  set(context, 'highlight', undefined)

  const node = view.graph?.node
  if (node) {
    const { clientWidth, clientHeight } = node

    merge(camera, fitToView(tree, { width: clientWidth, height: clientHeight }))
  }
}
