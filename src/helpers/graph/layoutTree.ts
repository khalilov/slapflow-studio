import { nanoid } from 'nanoid'
import { H_GAP, NODE_W, V_GAP, nodeHeight, snap } from '~/helpers/graph/layout'
import {
  type EdgeKind,
  type GraphEdge,
  type GraphModel,
  type GraphTree,
  type TreeEdge,
  type TreeLabel,
  type TreeNode,
} from '~/types'

type Outgoing = Record<EdgeKind, GraphEdge[]>

type LayoutNode = { node: TreeNode; depth: number }
type Layout = { nodes: LayoutNode[]; levels: Map<number, { min: number; max: number }> }

const KINDS: EdgeKind[] = ['event', 'entrypoint', 'then', 'catch']
const emptyOutgoing = (): Outgoing => ({ event: [], entrypoint: [], then: [], catch: [] })

export const layoutTree = (graph: GraphModel): GraphTree => {
  const next = new Map<string, Outgoing>()
  const incoming = new Set<string>()
  const childrenById = new Map<string, TreeNode[]>()
  const byId = new Map(graph.nodes.map((node) => [node.id, node]))
  const nodes: Record<string, TreeNode> = {}
  const edges: Record<string, TreeEdge> = {}
  const labels: GraphTree['labels'] = {}
  let roots: GraphModel['nodes'] = []
  let cursorY = 0

  for (const entry of Object.values(graph.cache.nodes)) {
    entry.graphIds = []
  }

  const levelsFor = (layoutNodes: LayoutNode[]): Layout['levels'] => {
    const levels: Layout['levels'] = new Map()

    for (const { node, depth } of layoutNodes) {
      const level = levels.get(depth)

      levels.set(depth, {
        min: Math.min(level?.min ?? Infinity, node.y),
        max: Math.max(level?.max ?? -Infinity, node.y + nodeHeight(node)),
      })
    }
    return levels
  }

  const place = (node: TreeNode): Layout => {
    const children = childrenById.get(node.graphId) ?? []
    const placed: LayoutNode[] = []
    let levels: Layout['levels'] = new Map()

    for (const child of children) {
      const layout = place(child)
      let offset = 0

      if (placed.length > 0) {
        offset = Math.max(
          ...[...layout.levels].map(([depth, level]) => {
            const occupied = levels.get(depth + 1)

            return occupied ? occupied.max + V_GAP - level.min : 0
          })
        )
      }
      for (const item of layout.nodes) {
        item.node.y += offset
        placed.push({ node: item.node, depth: item.depth + 1 })
      }
      levels = levelsFor(placed)
    }

    if (children.length > 0) {
      const center = snap((children[0]!.y + children.at(-1)!.y) / 2)

      for (const { node: child } of placed) {
        child.y = snap(child.y - center)
      }
    }
    node.y = 0

    const layoutNodes = [{ node, depth: 0 }, ...placed]

    return { nodes: layoutNodes, levels: levelsFor(layoutNodes) }
  }

  const visit = (sourceId: string, path: Set<string>, depth: number): TreeNode | undefined => {
    const source = byId.get(sourceId)

    if (!source) {
      return undefined
    }
    const graphId = nanoid()
    const node: TreeNode = {
      ...source,
      graphId,
      x: depth * (NODE_W + H_GAP),
      siblings: [],
    }
    const branch = new Set(path)
    const children: TreeNode[] = []

    nodes[graphId] = node
    childrenById.set(graphId, children)
    graph.cache.nodes[sourceId]?.graphIds.push(graphId)
    branch.add(sourceId)

    for (const kind of KINDS) {
      let index = 0

      for (const sourceEdge of next.get(sourceId)?.[kind] ?? []) {
        const childId = sourceEdge.to

        if (!branch.has(childId)) {
          const child = visit(childId, branch, depth + 1)

          if (child) {
            const edgeId = `${kind}:${graphId}:${index}`
            const edge: TreeEdge = {
              ...sourceEdge,
              graphId: edgeId,
              from: graphId,
              to: child.graphId,
              index,
              siblings: [],
            }
            const label: TreeLabel = { graphId: edgeId, edgeId, siblings: [] }

            edges[edgeId] = edge
            labels[edgeId] = label
            node.siblings.push(edge, label)
            child.siblings.push(edge, label)
            edge.siblings.push(node, child, label)
            label.siblings.push(node, child, edge)
            children.push(child)
            index += 1
          }
        }
      }
    }
    return node
  }

  for (const edge of graph.edges) {
    const entry = next.get(edge.from) ?? emptyOutgoing()

    entry[edge.kind].push(edge)
    next.set(edge.from, entry)
    incoming.add(edge.to)
  }

  roots = graph.nodes.filter((node) => !incoming.has(node.id))
  if (roots.length === 0) {
    roots = graph.nodes
  }

  for (const root of roots) {
    const rootNode = visit(root.id, new Set(), 0)

    if (rootNode) {
      const layout = place(rootNode)
      const minY = Math.min(...layout.nodes.map(({ node }) => node.y))
      const maxY = Math.max(...layout.nodes.map(({ node }) => node.y + nodeHeight(node)))
      const offset = cursorY - minY

      for (const { node } of layout.nodes) {
        node.y = snap(node.y + offset)
      }
      cursorY = snap(maxY + offset + V_GAP)
    }
  }

  return { nodes, edges, labels }
}
