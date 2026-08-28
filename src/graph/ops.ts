import { type Strategy } from 'slapflow'
import { type EdgeKind, type GraphEdge, type GraphModel, type GraphNode } from '../types'

export const findNode = (graph: GraphModel, id: string): GraphNode | undefined =>
  graph.nodes.find((node) => node.id === id)

export const findEdge = (graph: GraphModel, id: string): GraphEdge | undefined =>
  graph.edges.find((edge) => edge.id === id)

export const nodeEntrypointNames = (node: GraphNode): string[] => [
  ...new Set([...node.entrypointNames, ...node.busEntrypoints]),
]

export const listEntrypoints = (graph: GraphModel): string[] => {
  const seen = new Set<string>()
  const names: string[] = []

  for (const node of graph.nodes) {
    for (const name of nodeEntrypointNames(node)) {
      if (!seen.has(name)) {
        seen.add(name)
        names.push(name)
      }
    }
  }
  return names
}

export const addNode = (graph: GraphModel, id: string, strategy: Strategy): void => {
  graph.nodes.push({ id, x: 0, y: 0, entrypointNames: [], busEntrypoints: [], strategy })
}

export const removeNode = (graph: GraphModel, id: string): void => {
  graph.nodes = graph.nodes.filter((node) => node.id !== id)
  graph.edges = graph.edges.filter((edge) => edge.from !== id && edge.to !== id)
}

export const renameNode = (graph: GraphModel, from: string, to: string): void => {
  const node = findNode(graph, from)
  if (node) {
    node.id = to
    for (const edge of graph.edges) {
      if (edge.from === from) {
        edge.from = to
      }
      if (edge.to === from) {
        edge.to = to
      }
    }
    if (graph.events) {
      for (const binding of Object.values(graph.events)) {
        if (binding.entrypoint === from) {
          binding.entrypoint = to
        }
      }
    }
  }
}

export const addEdge = (graph: GraphModel, from: string, to: string, kind: EdgeKind): void => {
  const siblings = graph.edges.filter((edge) => edge.from === from && edge.kind === kind)
  const index = siblings.length > 0 ? Math.max(...siblings.map((edge) => edge.index)) + 1 : 0
  graph.edges.push({ id: `${kind}:${from}:${index}`, kind, from, to, index })
}

export const removeEdge = (graph: GraphModel, id: string): void => {
  graph.edges = graph.edges.filter((edge) => edge.id !== id)
}
