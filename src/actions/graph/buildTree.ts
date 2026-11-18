import { merge, set } from 'objwalk'
import { type Action } from 'slapflow'
import { fitToView } from '~/helpers/graph/fitToView'
import { createTree } from '~/helpers/tree/createTree'
import { type Context } from '~/types'

export const buildTree: Action<Context> = ({ context }) => {
  const { camera, model, showWithoutEntry, tree: previous, view } = context
  const tree = createTree(model, { withoutEntry: showWithoutEntry === true })
  const node = view.graph?.node

  previous?.dispose()
  tree.layout()

  const bounds = tree.bounds()

  set(context, 'tree', tree)
  set(context, 'selectedNodeId', undefined)
  set(context, 'selected', undefined)
  set(context, 'highlight', undefined)

  if (node && bounds) {
    const { clientWidth, clientHeight } = node

    merge(camera, fitToView(bounds, { width: clientWidth, height: clientHeight }))
  }
}
