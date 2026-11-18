import { expect, test } from 'bun:test'
import { H_GAP, NODE_W, V_GAP } from '~/helpers/graph/layout'
import { type LayoutNode, layoutTree, type LayoutSource } from '~/helpers/tree/layoutTree'

const node = (id: string, depth: number): LayoutNode => ({ id, depth, kind: 'strategy' })

const source = (roots: LayoutNode[], children: Record<string, LayoutNode[]>): LayoutSource => ({
  roots,
  children: (id) => children[id] ?? [],
})

test('layoutTree places nodes in columns by depth', () => {
  const positions = layoutTree(source([node('root', 0)], { root: [node('child', 1)] }))

  expect(positions.get('root')!.x).toBe(0)
  expect(positions.get('child')!.x).toBe(NODE_W + H_GAP)
})

test('layoutTree centers a parent over a single child', () => {
  const positions = layoutTree(source([node('root', 0)], { root: [node('child', 1)] }))

  expect(positions.get('root')!.y).toBe(positions.get('child')!.y)
})

test('layoutTree separates siblings by the vertical gap', () => {
  const positions = layoutTree(source([node('root', 0)], { root: [node('left', 1), node('right', 1)] }))
  const left = positions.get('left')!
  const right = positions.get('right')!

  expect(right.y - left.y).toBe(48 + V_GAP)
})

test('layoutTree packs a shallow sibling beside a deep subtree', () => {
  const positions = layoutTree(
    source([node('root', 0)], {
      root: [node('deep', 1), node('shallow', 1)],
      deep: [node('deep-a', 2), node('deep-b', 2)],
    })
  )
  const deep = positions.get('deep')!
  const shallow = positions.get('shallow')!
  const deepB = positions.get('deep-b')!

  expect(shallow.y - (deep.y + 48)).toBe(V_GAP)
  expect(shallow.y).toBeLessThan(deepB.y + 48)
})

test('layoutTree stacks roots in order', () => {
  const positions = layoutTree(source([node('first', 0), node('second', 0)], {}))
  const first = positions.get('first')!
  const second = positions.get('second')!

  expect(second.y).toBeGreaterThan(first.y)
})
