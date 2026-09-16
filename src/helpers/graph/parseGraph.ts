import { type GraphConfig } from '~/shared/types'
import { type GraphEdge, type GraphModel, type GraphNode } from '~/types'

const place = (layout: Record<string, { x: number; y: number }>, id: string): { x: number; y: number } => ({
  x: layout[id]?.x ?? 0,
  y: layout[id]?.y ?? 0,
})

export const parseGraph = (config: GraphConfig, layout: Record<string, { x: number; y: number }>): GraphModel => {
  const { entrypoints = {}, events = {}, strategies = {} } = config
  const strategyIds = new Set(Object.keys(strategies))
  const nodes: GraphNode[] = []
  const edges: GraphEdge[] = []

  for (const [id, strategy] of Object.entries(strategies)) {
    nodes.push({
      id,
      kind: 'strategy',
      ...place(layout, id),
      entrypointNames: [],
      busEntrypoints: [],
      strategy: { ...strategy },
    })
  }

  for (const [name, target] of Object.entries(entrypoints)) {
    const id = `entry:${name}`

    nodes.push({
      id,
      kind: 'entrypoint',
      ...place(layout, id),
      entrypointNames: [],
      busEntrypoints: [],
      entrypoint: { name, target },
    })
    if (strategyIds.has(target)) {
      edges.push({ id: `entrypoint:${name}`, kind: 'entrypoint', from: id, to: target, index: 0 })
    }
  }

  for (const [binding, ref] of Object.entries(events)) {
    const id = `event:${binding}`
    const hasEntry = entrypoints[ref.entrypoint] !== undefined

    nodes.push({
      id,
      kind: 'event',
      ...place(layout, id),
      entrypointNames: [],
      busEntrypoints: [],
      event: { binding, entrypoint: ref.entrypoint, ...(ref.options ? { options: ref.options } : {}) },
    })
    if (hasEntry) {
      edges.push({ id: `event:${binding}`, kind: 'event', from: id, to: `entry:${ref.entrypoint}`, index: 0 })
    } else if (strategyIds.has(ref.entrypoint)) {
      edges.push({ id: `event:${binding}`, kind: 'event', from: id, to: ref.entrypoint, index: 0 })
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
