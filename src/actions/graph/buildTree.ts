import { type Action } from 'slapflow'
import { set } from 'objwalk'
import { fitToView } from '~/helpers/graph/fitToView'
import { layoutTree } from '~/helpers/graph/layoutTree'
import { type Context } from '~/types'

export const buildTree: Action<Context> = ({ context }) => {
  const tree = layoutTree(context.graph)

  set(context, 'tree', tree)
  context.selectedNodeId = undefined

  const viewport = context.view.graph?.node
  if (viewport) {
    Object.assign(context.camera, fitToView(tree, { width: viewport.clientWidth, height: viewport.clientHeight }))
  }
}
