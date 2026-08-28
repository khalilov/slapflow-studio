import { serializeGraph } from '../graph/serialize'
import { type EditorState, type Project } from '../types'

export const toProject = (state: EditorState): Project => {
  const layout: Record<string, { x: number; y: number }> = {}

  for (const node of state.graph.nodes) {
    layout[node.id] = { x: node.x, y: node.y }
  }
  return { config: serializeGraph(state.graph), layout }
}
