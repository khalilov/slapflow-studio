import { type GraphModel } from '../types'

export const GAP = 24
export const NODE_W = 192
export const NODE_H = 48

export const snap = (value: number): number => Math.round(value / GAP) * GAP

export const autoLayout = (graph: GraphModel): void => {
  const byId = new Map(graph.nodes.map((node) => [node.id, node]))
  const layer = new Map<string, number>()
  const queue: string[] = []
  const incoming = new Set(graph.edges.filter((edge) => edge.kind === 'then').map((edge) => edge.to))
  const seeds = graph.nodes
    .filter((node) => node.entrypointNames.length > 0 || !incoming.has(node.id))
    .map((node) => node.id)

  for (const id of seeds) {
    if (!layer.has(id)) {
      layer.set(id, 0)
      queue.push(id)
    }
  }

  let head = 0
  while (head < queue.length) {
    const current = queue[head]
    head += 1
    if (current === undefined) {
      break
    }
    const currentLayer = layer.get(current) ?? 0
    for (const edge of graph.edges) {
      if (edge.from === current && edge.kind === 'then') {
        const next = Math.max(currentLayer + 1, layer.get(edge.to) ?? 0)
        if (!layer.has(edge.to)) {
          queue.push(edge.to)
        }
        layer.set(edge.to, next)
      }
    }
  }

  const columns = new Map<number, string[]>()
  const freeLayer = Math.max(0, ...layer.values()) + 1
  for (const node of graph.nodes) {
    const l = layer.get(node.id) ?? freeLayer
    const column = columns.get(l) ?? []
    column.push(node.id)
    columns.set(l, column)
  }

  const gapX = 96
  const gapY = 72
  for (const [l, ids] of columns) {
    ids.forEach((id, i) => {
      const node = byId.get(id)
      if (node) {
        node.x = l * (NODE_W + gapX)
        node.y = i * (NODE_H + gapY)
      }
    })
  }
}
