import { type GraphEdge } from '~/types'

export const reachable = (sources: string[], edges: GraphEdge[]): Set<string> => {
  const adjacency = new Map<string, string[]>()
  const seen = new Set<string>()
  const stack = [...sources]

  for (const edge of edges) {
    const targets = adjacency.get(edge.from) ?? []

    targets.push(edge.to)
    adjacency.set(edge.from, targets)
  }
  while (stack.length > 0) {
    const id = stack.pop()!
    const isNew = !seen.has(id)

    if (isNew) {
      seen.add(id)
      stack.push(...(adjacency.get(id) ?? []))
    }
  }
  return seen
}
