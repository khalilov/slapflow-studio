import { expect, test } from 'bun:test'
import { move } from '~/actions/graph/pan/move'
import { type Context, type TreeItem, type TreeNode } from '~/types'

test('panMove updates only the dragged node and its siblings', () => {
  const updates: string[] = []
  const sibling: TreeItem = { graphId: 'edge', siblings: [], update: () => updates.push('edge') }
  const node: TreeNode = {
    id: 'node',
    caption: 'node',
    graphId: 'graph-node',
    kind: 'strategy',
    x: 0,
    y: 0,
    entrypointNames: [],
    busEntrypoints: [],
    strategy: { fn: 'core.noop' },
    siblings: [sibling],
    update: () => updates.push('node'),
  }
  const context = {
    camera: { x: 0, y: 0, zoom: 1 },
    dragging: { nodeId: node.graphId, startX: 0, startY: 0, nodeX: 0, nodeY: 0 },
    tree: { nodes: { [node.graphId]: node }, edges: {}, labels: {} },
  } as unknown as Context

  move({ context, input: { x: 25, y: 47, target: null } } as never)

  expect({ x: node.x, y: node.y }).toEqual({ x: 24, y: 48 })
  expect(updates).toEqual(['node', 'edge'])
})
