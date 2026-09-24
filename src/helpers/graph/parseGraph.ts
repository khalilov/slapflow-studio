import { nanoid } from 'nanoid'
import { type GraphConfig } from '~/shared/types'
import { type GraphCache, type GraphEdge, type GraphModel, type GraphNode } from '~/types'

const place = (layout: Record<string, { x: number; y: number }>, id: string): { x: number; y: number } => ({
  x: layout[id]?.x ?? 0,
  y: layout[id]?.y ?? 0,
})

const reach = (id: string, adjacency: Map<string, string[]>): string[] => {
  const seen = new Set<string>()
  const stack = [...(adjacency.get(id) ?? [])]

  while (stack.length > 0) {
    const current = stack.pop()!

    if (!seen.has(current)) {
      seen.add(current)
      stack.push(...(adjacency.get(current) ?? []))
    }
  }
  seen.delete(id)
  return [...seen]
}

const buildCache = (nodes: GraphNode[], edges: GraphEdge[]): GraphCache => {
  const children = new Map<string, string[]>()
  const parents = new Map<string, string[]>()
  const cache: GraphCache = { nodes: {} }

  for (const node of nodes) {
    children.set(node.id, [])
    parents.set(node.id, [])
  }
  for (const edge of edges) {
    children.get(edge.from)?.push(edge.to)
    parents.get(edge.to)?.push(edge.from)
  }
  for (const node of nodes) {
    cache.nodes[node.id] = {
      parents: reach(node.id, parents),
      children: reach(node.id, children),
      graphIds: [],
    }
  }
  return cache
}

export const parseGraph = (config: GraphConfig, layout: Record<string, { x: number; y: number }>): GraphModel => {
  const { entrypoints = {}, events = {}, strategies = {} } = config
  const nodes: GraphNode[] = []
  const edges: GraphEdge[] = []
  const strategyId = new Map<string, string>()
  const entrypointId = new Map<string, string>()

  for (const [name, strategy] of Object.entries(strategies)) {
    const id = nanoid(10)

    strategyId.set(name, id)
    nodes.push({
      id,
      caption: name,
      kind: 'strategy',
      ...place(layout, name),
      entrypointNames: [],
      busEntrypoints: [],
      strategy: { ...strategy },
    })
  }

  for (const [name, target] of Object.entries(entrypoints)) {
    const id = nanoid(10)

    entrypointId.set(name, id)
    nodes.push({
      id,
      caption: name,
      kind: 'entrypoint',
      ...place(layout, `entry:${name}`),
      entrypointNames: [],
      busEntrypoints: [],
      entrypoint: { name, target },
    })
    const to = strategyId.get(target)

    if (to) {
      edges.push({ id: `entrypoint:${name}`, kind: 'entrypoint', from: id, to, index: 0 })
    }
  }

  for (const [binding, ref] of Object.entries(events)) {
    const id = nanoid(10)

    nodes.push({
      id,
      caption: binding,
      kind: 'event',
      ...place(layout, `event:${binding}`),
      entrypointNames: [],
      busEntrypoints: [],
      event: { binding, entrypoint: ref.entrypoint, ...(ref.options ? { options: ref.options } : {}) },
    })
    const to = entrypointId.get(ref.entrypoint) ?? strategyId.get(ref.entrypoint)

    if (to) {
      edges.push({ id: `event:${binding}`, kind: 'event', from: id, to, index: 0 })
    }
  }

  for (const node of nodes) {
    if (node.kind !== 'strategy' || !node.strategy) {
      continue
    }
    for (const kind of ['then', 'catch'] as const) {
      const list = node.strategy[kind]

      if (!list) {
        continue
      }
      list.forEach((item, index) => {
        const target = typeof item === 'string' ? item : item.strategy
        const to = strategyId.get(target)

        if (to) {
          edges.push({
            id: `${kind}:${node.id}:${index}`,
            kind,
            from: node.id,
            to,
            index,
            ...(typeof item !== 'string' && item.when !== undefined ? { when: item.when } : {}),
            ...(typeof item !== 'string' && item.props !== undefined ? { props: item.props } : {}),
          })
        }
      })
    }
  }

  const graph: GraphModel = { nodes, edges, cache: buildCache(nodes, edges) }

  if (config.events) {
    graph.events = config.events
  }
  return graph
}
