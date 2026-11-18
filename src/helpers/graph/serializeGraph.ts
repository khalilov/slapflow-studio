import { type Next, type Strategy } from 'slapflow'
import { type GraphConfig } from '~/shared/types'
import { type GraphEdge, type GraphModel } from '~/types'

export const serializeGraph = (graph: GraphModel): GraphConfig => {
  const captionById = new Map(graph.nodes.map((node) => [node.id, node.caption]))
  const strategies: Record<string, Strategy> = {}

  for (const node of graph.nodes) {
    if (node.kind !== 'strategy' || !node.strategy) {
      continue
    }
    const strategy: Strategy = { ...node.strategy }
    delete strategy.then
    delete strategy.catch

    for (const kind of ['then', 'catch'] as const) {
      const edges = graph.edges
        .filter((edge) => edge.from === node.id && edge.kind === kind)
        .sort((a, b) => a.index - b.index)
      if (edges.length > 0) {
        strategy[kind] = edges.map((edge) => toNext(edge, captionById))
      }
    }
    strategies[node.caption] = strategy
  }

  const entrypoints: Record<string, string> = {}
  for (const node of graph.nodes) {
    if (node.kind === 'entrypoint' && node.entrypoint) {
      const { name, target } = node.entrypoint

      entrypoints[name] = target
    }
  }

  const config: GraphConfig = { strategies }
  if (Object.keys(entrypoints).length > 0) {
    config.entrypoints = entrypoints
  }
  if (graph.events) {
    config.events = graph.events
  }
  return config
}

const toNext = (edge: GraphEdge, captionById: Map<string, string>): Next => {
  const target = captionById.get(edge.to) ?? edge.to

  if (edge.when === undefined && edge.props === undefined) {
    return target
  }
  return {
    strategy: target,
    ...(edge.when !== undefined ? { when: edge.when } : {}),
    ...(edge.props !== undefined ? { props: edge.props } : {}),
  }
}
