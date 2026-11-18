import { collection, entity } from 'entitymate'
import { nanoid } from 'nanoid'
import { H_GAP, NODE_W, nodeHeight } from '~/helpers/graph/layout'
import {
  type EdgeKind,
  type GraphEdge,
  type GraphModel,
  type Tree,
  type TreeBounds,
  type TreeEdge,
  type TreeEdgeRow,
  type TreeLayoutOptions,
  type TreeNode,
  type TreeNodeRow,
  type TreeOptions,
} from '~/types'
import { layoutTree } from './layoutTree'
import { selectRoots } from './selectRoots'

const EDGE_KINDS: EdgeKind[] = ['entrypoint', 'then', 'catch']

type NodeStore = {
  get(id: string): TreeNode | undefined
  getBy(key: 'parentId', value: string): { rows: readonly TreeNode[] }
}

const hooks = (): Map<string, Set<() => void>> => new Map()

const bind = (registry: Map<string, Set<() => void>>, id: string, update: () => void): (() => void) => {
  const updates = registry.get(id) ?? new Set<() => void>()

  updates.add(update)
  registry.set(id, updates)
  return () => {
    updates.delete(update)
  }
}

const notify = (registry: Map<string, Set<() => void>>, id: string): void => {
  for (const update of registry.get(id) ?? []) {
    update()
  }
}

export const createTree = (graph: GraphModel, { withoutEntry = false }: TreeOptions = {}): Tree => {
  const nodeRows: TreeNodeRow[] = []
  const edgeRows: TreeEdgeRow[] = []
  const outgoing = new Map<string, GraphEdge[]>()
  const sources = new Map(graph.nodes.map((node) => [node.id, node]))
  const entrypointTargets = new Set(graph.edges.filter(({ kind }) => kind === 'entrypoint').map(({ to }) => to))
  const roots = selectRoots(graph.nodes, graph.edges, withoutEntry)
  const nodeHooks = hooks()
  const edgeHooks = hooks()
  let nodeStore: NodeStore | undefined

  for (const edge of graph.edges) {
    const bucket = outgoing.get(edge.from) ?? []

    bucket.push(edge)
    outgoing.set(edge.from, bucket)
  }

  const visit = (
    sourceId: string,
    parentId: string | undefined,
    rootId: string,
    depth: number,
    path: Set<string>
  ): string | undefined => {
    const source = sources.get(sourceId)
    let result: string | undefined

    if (source) {
      const id = nanoid()
      const branch = new Set(path)
      const outgoingEdges = outgoing.get(sourceId) ?? []

      result = id
      nodeRows.push({
        id,
        sourceId,
        ...(parentId === undefined ? {} : { parentId }),
        rootId,
        depth,
        x: depth * (NODE_W + H_GAP),
        y: 0,
        caption: source.caption,
        kind: source.kind,
        ...(source.strategy ? { strategy: source.strategy } : {}),
        ...(source.entrypoint ? { entrypoint: source.entrypoint } : {}),
        ...(entrypointTargets.has(sourceId) ? { entrypointTarget: true } : {}),
      })
      branch.add(sourceId)

      let index = 0

      for (const kind of EDGE_KINDS) {
        for (const edge of outgoingEdges) {
          if (edge.kind === kind && !branch.has(edge.to)) {
            const childId = visit(edge.to, id, rootId, depth + 1, branch)

            if (childId) {
              edgeRows.push({
                id: `${kind}:${id}:${index}`,
                kind,
                from: id,
                to: childId,
                index,
                ...(edge.when === undefined ? {} : { when: edge.when }),
                ...(edge.props === undefined ? {} : { props: edge.props }),
              })
              index += 1
            }
          }
        }
      }
    }
    return result
  }

  for (const root of roots) {
    visit(root.id, undefined, root.id, 0, new Set())
  }

  const nodes = collection(
    nodeRows,
    ({ _id, row }) =>
      entity({
        get parent() {
          return row.parentId === undefined ? undefined : nodeStore?.get(row.parentId)
        },
        get children() {
          return nodeStore?.getBy('parentId', _id).rows ?? []
        },
      }),
    {
      cacheBy: {
        parentId: {},
        sourceId: {},
        rootId: {},
        isRoot: { select: ({ parentId }) => parentId === undefined },
      },
    }
  )

  nodeStore = nodes
  const edges = collection(
    edgeRows,
    ({ row, relations }) =>
      entity({
        get fromNode() {
          return relations.nodes.require(row.from)
        },
        get toNode() {
          return relations.nodes.require(row.to)
        },
      }),
    {
      relations: { nodes },
      cacheBy: { from: {}, to: {} },
    }
  )

  const edgesOfNode = (id: string): readonly TreeEdge[] => {
    const near = [...edges.getBy('from', id).rows, ...edges.getBy('to', id).rows]
    const unique = new Map(near.map((edge) => [edge.id, edge]))

    return [...unique.values()]
  }

  const notifyNode = (id: string): void => {
    notify(nodeHooks, id)
    for (const edge of edgesOfNode(id)) {
      notify(edgeHooks, edge.id)
    }
  }

  const invalidateAll = (): void => {
    for (const id of nodeHooks.keys()) {
      notify(nodeHooks, id)
    }
    for (const id of edgeHooks.keys()) {
      notify(edgeHooks, id)
    }
  }

  const layout = (options: TreeLayoutOptions = {}): void => {
    const positions = layoutTree(
      {
        roots: nodes.getBy('isRoot', true).rows,
        children: (id) => nodes.getBy('parentId', id).rows,
      },
      options
    )

    for (const [id, point] of positions) {
      nodes.update(id, point)
    }
    invalidateAll()
  }

  const bounds = (): TreeBounds | undefined => {
    const items = nodes.rows

    if (items.length > 0) {
      return {
        minX: Math.min(...items.map(({ x }) => x)),
        minY: Math.min(...items.map(({ y }) => y)),
        maxX: Math.max(...items.map(({ x }) => x + NODE_W)),
        maxY: Math.max(...items.map((node) => node.y + nodeHeight(node))),
      }
    }
    return undefined
  }

  const moveNode = (id: string, x: number, y: number): void => {
    nodes.update(id, { x, y })
    notifyNode(id)
  }

  const invalidateEdge = (id: string): void => {
    notify(edgeHooks, id)
  }

  return {
    roots: () => nodes.getBy('isRoot', true).rows,
    nodes: () => nodes.rows,
    edges: () => edges.rows,
    node: (id) => nodes.get(id),
    edge: (id) => edges.get(id),
    children: (id) => nodes.getBy('parentId', id).rows,
    edgesOfNode,
    duplicatesOf: (sourceId) => nodes.getBy('sourceId', sourceId).rows,
    moveNode,
    layout,
    bounds,
    bindNode: (id, update) => bind(nodeHooks, id, update),
    bindEdge: (id, update) => bind(edgeHooks, id, update),
    invalidateNode: notifyNode,
    invalidateEdge,
    invalidateAll,
    dispose: () => {
      nodeHooks.clear()
      edgeHooks.clear()
      nodes.dispose()
      edges.dispose()
    },
  } satisfies Tree
}
