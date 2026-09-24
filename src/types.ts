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
  tree?: GraphTree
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

export type EdgeKind = 'then' | 'catch' | 'event' | 'entrypoint'

export type GraphNode = {
  id: string
  caption: string
  kind: NodeKind
  x: number
  y: number
  entrypointNames: string[]
  busEntrypoints: string[]
  strategy?: Strategy
  event?: { binding: string } & BusBinding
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
  graphIds: string[]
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

export type TreeItem = {
  graphId: string
  siblings: TreeItem[]
  update?: () => void
}

export type TreeNode = GraphNode & TreeItem
export type TreeEdge = GraphEdge & TreeItem
export type TreeLabel = TreeItem & { edgeId: string }

export type GraphTree = {
  nodes: Record<string, TreeNode>
  edges: Record<string, TreeEdge>
  labels: Record<string, TreeLabel>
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
