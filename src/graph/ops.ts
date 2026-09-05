import { type GraphModel, type GraphNode } from '../types'

export const findNode = (graph: GraphModel, id: string): GraphNode | undefined =>
  graph.nodes.find((node) => node.id === id)

export const nodeEntrypointNames = (node: GraphNode): string[] => [
  ...new Set([...node.entrypointNames, ...node.busEntrypoints]),
]
