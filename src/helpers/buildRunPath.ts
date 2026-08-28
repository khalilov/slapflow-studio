import { type TraceEntry } from 'slapflow'

export const buildRunPath = (trace: TraceEntry[] | undefined): { nodes: Set<string>; edges: Set<string> } => {
  const nodes = new Set<string>()
  const edges = new Set<string>()
  const order = trace ?? []
  for (const entry of order) {
    nodes.add(entry.strategy)
  }
  for (let i = 0; i < order.length - 1; i += 1) {
    const current = order[i]
    const next = order[i + 1]
    if (current && next) {
      edges.add(`${current.strategy}->${next.strategy}`)
    }
  }
  return { nodes, edges }
}
