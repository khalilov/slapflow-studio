import { type GraphConfig, type GraphEdge, type GraphModel, type GraphNode } from '~/types'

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
