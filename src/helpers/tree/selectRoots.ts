import { type GraphEdge, type GraphNode } from '~/types'
import { reachable } from './reachable'

export const selectRoots = (nodes: GraphNode[], edges: GraphEdge[], withoutEntry: boolean): GraphNode[] => {
  const entrypoints = nodes.filter(({ kind }) => kind === 'entrypoint')
  const strategies = nodes.filter(({ kind }) => kind === 'strategy')
  const incoming = new Set(edges.map(({ to }) => to))
  const heads = nodes.filter(({ id }) => !incoming.has(id))

  if (withoutEntry) {
    const reached = reachable(
      entrypoints.map(({ id }) => id),
      edges
    )
    const orphans = strategies.filter(({ id }) => !reached.has(id))
    const orphanRoots = orphans.filter(({ id }) => !incoming.has(id))

    if (orphanRoots.length > 0) {
      return [...entrypoints, ...orphanRoots]
    }
    return [...entrypoints, ...orphans]
  }
  if (entrypoints.length > 0) {
    return entrypoints
  }
  if (heads.length > 0) {
    return heads
  }
  return strategies
}
