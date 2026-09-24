import { expect, test } from 'bun:test'
import { layoutTree } from '~/helpers/graph/layoutTree'
import { type GraphModel } from '~/types'

const strategy = (id: string, entrypointNames: string[] = []) => ({
  id,
  caption: id,
  kind: 'strategy' as const,
  x: 0,
  y: 0,
  entrypointNames,
  busEntrypoints: [],
  strategy: { fn: 'core.noop' },
})

test('layoutTree builds a compact tree with linked siblings', () => {
  const graph: GraphModel = {
    nodes: [strategy('root', ['start']), strategy('left'), strategy('right')],
    edges: [
      { id: 'then:root:0', kind: 'then', from: 'root', to: 'left', index: 0 },
      { id: 'catch:root:0', kind: 'catch', from: 'root', to: 'right', index: 0 },
    ],
    cache: { nodes: {} },
  }
  const tree = layoutTree(graph)
  const nodes = Object.values(tree.nodes)
  const root = nodes.find((node) => node.id === 'root')

  expect(nodes).toHaveLength(3)
  expect(Object.values(tree.edges)).toHaveLength(2)
  expect(Object.values(tree.labels)).toHaveLength(2)
  expect(root?.siblings).toHaveLength(4)
  expect(root?.x).toBe(0)
  expect(root?.y).toBe(48)
  expect(new Set(nodes.map((node) => node.graphId)).size).toBe(3)
})

test('layoutTree packs shallow branches into deeper empty space', () => {
  const ids = ['root', 'branch', 'leaf', 'deep-a', 'deep-b', 'deep-c']
  const graph: GraphModel = {
    nodes: [strategy('root', ['start']), ...ids.slice(1).map((id) => strategy(id))],
    edges: [
      { id: 'then:root:0', kind: 'then', from: 'root', to: 'branch', index: 0 },
      { id: 'then:root:1', kind: 'then', from: 'root', to: 'leaf', index: 1 },
      { id: 'then:branch:0', kind: 'then', from: 'branch', to: 'deep-a', index: 0 },
      { id: 'then:branch:1', kind: 'then', from: 'branch', to: 'deep-b', index: 1 },
      { id: 'then:branch:2', kind: 'then', from: 'branch', to: 'deep-c', index: 2 },
    ],
    cache: { nodes: {} },
  }
  const nodes = Object.values(layoutTree(graph).nodes)
  const branch = nodes.find((node) => node.id === 'branch')!
  const leaf = nodes.find((node) => node.id === 'leaf')!

  expect(leaf.y - branch.y).toBe(72)
  expect(nodes.every((node) => node.x % 24 === 0 && node.y % 24 === 0)).toBe(true)
})
