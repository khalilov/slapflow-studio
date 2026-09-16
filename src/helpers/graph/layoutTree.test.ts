import { expect, test } from 'bun:test'
import { layoutTree } from '~/helpers/graph/layoutTree'
import { type GraphModel } from '~/types'

test('layoutTree builds a compact tree with linked siblings', () => {
  const graph: GraphModel = {
    nodes: ['root', 'left', 'right'].map((id) => ({
      id,
      kind: 'strategy' as const,
      x: 0,
      y: 0,
      entrypointNames: id === 'root' ? ['start'] : [],
      busEntrypoints: [],
      strategy: { fn: 'core.noop' },
    })),
    edges: [
      { id: 'then:root:0', kind: 'then', from: 'root', to: 'left', index: 0 },
      { id: 'catch:root:0', kind: 'catch', from: 'root', to: 'right', index: 0 },
    ],
  }
  const tree = layoutTree(graph)
  const nodes = Object.values(tree.nodes)
  const root = nodes.find((node) => node.originalId === 'root')

  expect(nodes).toHaveLength(3)
  expect(Object.values(tree.edges)).toHaveLength(2)
  expect(Object.values(tree.labels)).toHaveLength(2)
  expect(root?.siblings).toHaveLength(4)
  expect(root?.x).toBe(0)
  expect(root?.y).toBe(48)
})

test('layoutTree packs shallow branches into deeper empty space', () => {
  const ids = ['root', 'branch', 'leaf', 'deep-a', 'deep-b', 'deep-c']
  const graph: GraphModel = {
    nodes: ids.map((id) => ({
      id,
      kind: 'strategy' as const,
      x: 0,
      y: 0,
      entrypointNames: id === 'root' ? ['start'] : [],
      busEntrypoints: [],
      strategy: { fn: 'core.noop' },
    })),
    edges: [
      { id: 'then:root:0', kind: 'then', from: 'root', to: 'branch', index: 0 },
      { id: 'then:root:1', kind: 'then', from: 'root', to: 'leaf', index: 1 },
      { id: 'then:branch:0', kind: 'then', from: 'branch', to: 'deep-a', index: 0 },
      { id: 'then:branch:1', kind: 'then', from: 'branch', to: 'deep-b', index: 1 },
      { id: 'then:branch:2', kind: 'then', from: 'branch', to: 'deep-c', index: 2 },
    ],
  }
  const nodes = Object.values(layoutTree(graph).nodes)
  const branch = nodes.find((node) => node.originalId === 'branch')!
  const leaf = nodes.find((node) => node.originalId === 'leaf')!

  expect(leaf.y - branch.y).toBe(72)
  expect(nodes.every((node) => node.x % 24 === 0 && node.y % 24 === 0)).toBe(true)
})
