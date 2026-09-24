import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { type Context } from '~/types'

export const highlight: Action<Context> = ({ context }) => {
  const { model, selected, tree } = context
  const cache = selected ? model.cache.nodes[selected.id] : undefined
  const ids = selected && cache ? new Set([selected.id, ...cache.parents, ...cache.children]) : undefined

  set(context, 'highlight', ids)

  if (!tree) {
    return
  }
  for (const node of Object.values(tree.nodes)) {
    node.update?.()
  }
  for (const edge of Object.values(tree.edges)) {
    edge.update?.()
  }
  for (const label of Object.values(tree.labels)) {
    label.update?.()
  }
}
