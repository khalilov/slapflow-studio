import { expect, test } from 'bun:test'
import { move } from '~/actions/graph/pan/move'
import { type Context, type Tree } from '~/types'

test('panMove snaps the dragged node position', () => {
  const moved: { x: number; y: number }[] = []
  const tree = {
    node: () => ({ id: 'graph-node', x: 0, y: 0 }),
    moveNode: (_id: string, x: number, y: number) => moved.push({ x, y }),
  } as unknown as Tree
  const context = {
    camera: { x: 0, y: 0, zoom: 1 },
    dragging: { nodeId: 'graph-node', startX: 0, startY: 0, nodeX: 0, nodeY: 0 },
    tree,
  } as unknown as Context

  move({ context, input: { x: 25, y: 47, target: null } } as never)

  expect(moved).toEqual([{ x: 24, y: 48 }])
})
