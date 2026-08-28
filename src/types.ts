import {
  type Config,
  type ConditionExpression,
  type Mode,
  type Props,
  type RunResult,
  type Strategy,
  type ValidationResult,
} from 'slapflow'

export type RunOutcome = {
  validation: ValidationResult
  result?: RunResult<Record<string, unknown>>
  error?: unknown
}

export type EdgeKind = 'then' | 'catch'

export type BusBinding = {
  entrypoint: string
  options?: Record<string, unknown>
}

export type GraphConfig = Config & { events?: Record<string, BusBinding> }

export type GraphNode = {
  id: string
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

export type Selection = { type: 'node'; id: string } | { type: 'edge'; id: string } | null

export type RunPath = {
  nodes: Set<string>
  edges: Set<string>
} | null

export type Project = {
  config: Config
  layout: Record<string, { x: number; y: number }>
}

export type Hit =
  | { type: 'node'; id: string }
  | { type: 'port'; nodeId: string; kind: EdgeKind }
  | { type: 'edge'; id: string }
  | { type: 'background' }

export type PointerState = {
  mode: 'none' | 'pan' | 'move' | 'link'
  hit: Hit | null
  startX: number
  startY: number
  startViewX: number
  startViewY: number
  startNodeX: number
  startNodeY: number
  nodeId: string | null
  linkKind: EdgeKind | null
  linkTarget: { x: number; y: number } | null
  moved: boolean
}

export type EditorState = {
  graph: GraphModel
  selection: Selection
  runPath: RunPath
  runOutcome: RunOutcome | null
  selectedEntrypoint: string
  runInput: string
  view: { x: number; y: number; zoom: number }
  pointer: PointerState
  history: { past: GraphModel[]; future: GraphModel[] }
  needsRender: boolean
}

export type NodePatch = {
  fn?: string
  mode?: Mode | null
  terminal?: boolean
  description?: string
  when?: ConditionExpression | null
  props?: Props | null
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

export type KeyInput = {
  key: string
  metaKey: boolean
  ctrlKey: boolean
  shiftKey: boolean
}

export type EditorCmd =
  | { type: 'cmd'; name: 'addNode' }
  | { type: 'cmd'; name: 'removeSelected' }
  | { type: 'cmd'; name: 'undo' }
  | { type: 'cmd'; name: 'redo' }
  | { type: 'cmd'; name: 'newProject' }
  | { type: 'cmd'; name: 'autoLayout' }
  | { type: 'cmd'; name: 'openProject'; project: Project }
  | { type: 'cmd'; name: 'saveProject' }
  | { type: 'cmd'; name: 'exportConfig' }
  | { type: 'cmd'; name: 'selectDemo'; id: string }
  | { type: 'cmd'; name: 'run'; entrypoint: string; input: string }
  | { type: 'cmd'; name: 'updateNode'; id: string; patch: NodePatch }
  | { type: 'cmd'; name: 'renameNode'; from: string; to: string }
  | { type: 'cmd'; name: 'toggleEntrypoint'; id: string; entrypointName: string }
  | { type: 'cmd'; name: 'updateEdge'; id: string; patch: { when?: unknown; props?: unknown } }
  | { type: 'cmd'; name: 'selectEntrypoint'; entrypointName: string }
  | { type: 'cmd'; name: 'setRunInput'; value: string }

export type EditorBusEvents = {
  'editor.command': EditorCmd
  'slapflow.run.finished': Record<string, unknown>
  'slapflow.run.failed': Record<string, unknown>
}
