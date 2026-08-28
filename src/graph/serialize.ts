import { type Next, type Strategy } from 'slapflow'
import { type GraphConfig, type GraphEdge, type GraphModel, type GraphNode } from '../types'

export const parseGraph = (config: GraphConfig, layout: Record<string, { x: number; y: number }>): GraphModel => {
  const entrypointFor = new Map<string, string[]>()
  const busEntrypointFor = new Map<string, string[]>()

  for (const [name, target] of Object.entries(config.entrypoints ?? {})) {
    const list = entrypointFor.get(target) ?? []
    list.push(name)
    entrypointFor.set(target, list)
  }

  for (const binding of Object.values(config.events ?? {})) {
    const target = binding.entrypoint
    const list = busEntrypointFor.get(target) ?? []
    if (!list.includes(target)) {
      list.push(target)
    }
    busEntrypointFor.set(target, list)
  }

  const nodes: GraphNode[] = Object.entries(config.strategies).map(([id, strategy]) => ({
    id,
    x: layout[id]?.x ?? 0,
    y: layout[id]?.y ?? 0,
    entrypointNames: entrypointFor.get(id) ?? [],
    busEntrypoints: busEntrypointFor.get(id) ?? [],
    strategy: { ...strategy },
  }))

  const edges: GraphEdge[] = []

  for (const node of nodes) {
    for (const kind of ['then', 'catch'] as const) {
      const list = node.strategy[kind]
      if (!list) {
        continue
      }
      list.forEach((item, index) => {
        const target = typeof item === 'string' ? item : item.strategy
        const meta = typeof item === 'string' ? undefined : item
        edges.push({
          id: `${kind}:${node.id}:${index}`,
          kind,
          from: node.id,
          to: target,
          index,
          ...(meta?.when !== undefined ? { when: meta.when } : {}),
          ...(meta?.props !== undefined ? { props: meta.props } : {}),
        })
      })
    }
  }

  const graph: GraphModel = { nodes, edges }
  if (config.events) {
    graph.events = config.events
  }
  return graph
}

export const serializeGraph = (graph: GraphModel): GraphConfig => {
  const strategies: Record<string, Strategy> = {}

  for (const node of graph.nodes) {
    const strategy: Strategy = { ...node.strategy }
    delete strategy.then
    delete strategy.catch

    for (const kind of ['then', 'catch'] as const) {
      const edges = graph.edges
        .filter((edge) => edge.from === node.id && edge.kind === kind)
        .sort((a, b) => a.index - b.index)
      if (edges.length > 0) {
        strategy[kind] = edges.map(toNext)
      }
    }
    strategies[node.id] = strategy
  }

  const entrypoints: Record<string, string> = {}
  for (const node of graph.nodes) {
    for (const name of node.entrypointNames) {
      entrypoints[name] = node.id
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

const toNext = (edge: GraphEdge): Next => {
  if (edge.when === undefined && edge.props === undefined) {
    return edge.to
  }
  return {
    strategy: edge.to,
    ...(edge.when !== undefined ? { when: edge.when } : {}),
    ...(edge.props !== undefined ? { props: edge.props } : {}),
  }
}
