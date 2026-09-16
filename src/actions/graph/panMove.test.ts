import { expect, test } from 'bun:test'
import { panMove } from '~/actions/graph/panMove'
import { type Context, type TreeItem, type TreeNode } from '~/types'

test('panMove updates only the dragged node and its siblings', () => {
  const updates: string[] = []
  const sibling: TreeItem = { id: 'edge', siblings: [], update: () => updates.push('edge') }
  const node: TreeNode = {
    id: 'node',
    kind: 'strategy',
    originalId: 'source',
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
    dragging: { nodeId: node.id, startX: 0, startY: 0, nodeX: 0, nodeY: 0 },
    tree: { nodes: { node }, edges: {}, labels: {} },
  } as unknown as Context

  panMove({ context, input: { x: 25, y: 47, target: null } } as never)

  expect({ x: node.x, y: node.y }).toEqual({ x: 24, y: 48 })
  expect(updates).toEqual(['node', 'edge'])
})
