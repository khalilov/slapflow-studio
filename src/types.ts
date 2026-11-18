import { type App } from 'loomel'
import { type Bus, type ConditionExpression, type Props, type Strategy } from 'slapflow'
import { type BusBinding, type GraphConfig, type NodeKind, type Project } from '~/shared/types'

export type Context = {
  model: GraphModel
  layout: App<HTMLElement>
  view: Record<string, App<HTMLElement>>
  camera: { x: number; y: number; zoom: number }
  bus: Bus<EditorBusEvents>
  config?: GraphConfig
  project?: Project
  selected?: { kind: NodeKind; ref: string; id: string }
  highlight?: Set<string>
  drag?: { active: boolean; startX: number; startY: number; camX: number; camY: number }
  dragging?: { nodeId: string; startX: number; startY: number; nodeX: number; nodeY: number }
  selectedNodeId?: string
  showWithoutEntry?: boolean
  tree?: Tree
  playground?: {
    root: App<HTMLElement>
    world: App<HTMLElement>
    edges: App<SVGSVGElement>
    labels: App<HTMLElement>
    nodes: App<HTMLElement>
  }
}

export type EditorCommand = {
  name: string
  type?: 'command'
  checked?: boolean
  original?: string
  config?: GraphConfig
}

export type EditorBusEvents = {
  'editor.command': EditorCommand
}

export type Control =
  | { kind: 'command'; action: string; caption: string; disabled?: boolean }
  | { kind: 'open'; caption: string }
  | { kind: 'file' }

export type EdgeKind = 'then' | 'catch' | 'entrypoint'

export type GraphNode = {
  id: string
  caption: string
  kind: NodeKind
  x: number
  y: number
  strategy?: Strategy
  entrypoint?: { name: string; target: string }
}

export type GraphEdge = {
  id: string
  kind: EdgeKind
  from: string
  to: string
  index: number
  when?: ConditionExpression
  props?: Props
}

export type GraphCacheNode = {
  parents: string[]
  children: string[]
}

export type GraphCache = {
  nodes: Record<string, GraphCacheNode>
}

export type GraphModel = {
  nodes: GraphNode[]
  edges: GraphEdge[]
  cache: GraphCache
  events?: Record<string, BusBinding>
}

export type TreeNodeRow = {
  id: string
  sourceId: string
  parentId?: string
  rootId: string
  depth: number
  x: number
  y: number
  caption: string
  kind: NodeKind
  strategy?: Strategy
  entrypoint?: { name: string; target: string }
  entrypointTarget?: boolean
}

export type TreeEdgeRow = {
  id: string
  kind: EdgeKind
  from: string
  to: string
  index: number
  when?: ConditionExpression
  props?: Props
}

export type TreeNode = TreeNodeRow & {
  readonly parent?: TreeNode
  readonly children: readonly TreeNode[]
}

export type TreeEdge = TreeEdgeRow & {
  readonly fromNode: TreeNode
  readonly toNode: TreeNode
}

export type TreeBounds = {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

export type TreeOptions = {
  withoutEntry?: boolean
}

export type TreeLayoutOptions = {
  vGap?: number
  rootGap?: number
}

export type Tree = {
  roots(): readonly TreeNode[]
  nodes(): readonly TreeNode[]
  edges(): readonly TreeEdge[]
  node(id: string): TreeNode | undefined
  edge(id: string): TreeEdge | undefined
  children(id: string): readonly TreeNode[]
  edgesOfNode(id: string): readonly TreeEdge[]
  duplicatesOf(sourceId: string): readonly TreeNode[]
  moveNode(id: string, x: number, y: number): void
  layout(options?: TreeLayoutOptions): void
  bounds(): TreeBounds | undefined
  bindNode(id: string, update: () => void): () => void
  bindEdge(id: string, update: () => void): () => void
  invalidateNode(id: string): void
  invalidateEdge(id: string): void
  invalidateAll(): void
  dispose(): void
}

export type PointerInput = {
  x: number
  y: number
  target: EventTarget | null
}

export type WheelInput = {
  x: number
  y: number
  deltaY: number
}
