import { type App } from 'loomel'
import { type Bus, type Config, type ConditionExpression, type Props, type Strategy } from 'slapflow'

export type Context = {
  graph: GraphModel
  layout: App<HTMLElement>
  view: Record<string, App<HTMLElement>>
  camera: { x: number; y: number; zoom: number }
  bus: Bus
  drag?: { active: boolean; startX: number; startY: number; camX: number; camY: number }
  nodeDrag?: { nodeId: string; startX: number; startY: number; nodeX: number; nodeY: number }
  selectedNodeId?: string
  tree?: GraphTree
  graphView?: {
    root: App<HTMLElement>
    world: App<HTMLElement>
    edges: SVGSVGElement
    labels: App<HTMLElement>
    nodes: App<HTMLElement>
  }
}

export type EditorCommand = { type: 'command'; name: string }

export type EditorBusEvents = {
  'editor.command': EditorCommand
}

export type EdgeKind = 'then' | 'catch'

export type BusBinding = {
  entrypoint: string
  options?: Record<string, unknown>
}

export type GraphConfig = Config & { events?: Record<string, BusBinding> }

export type GraphNode = {
  id: string
  originalId?: string
  x: number
  y: number
  entrypointNames: string[]
  busEntrypoints: string[]
  strategy: Strategy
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

export type GraphModel = {
  nodes: GraphNode[]
  edges: GraphEdge[]
  events?: Record<string, BusBinding>
}

export type TreeItem = {
  id: string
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

export type Project = {
  config: Config
  layout: Record<string, { x: number; y: number }>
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
