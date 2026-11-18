import { expect, test } from 'bun:test'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { createTree } from '~/helpers/tree/createTree'
import { type GraphConfig } from '~/shared/types'

const config = {
  entrypoints: { first: 'main', second: 'main' },
  strategies: {
    main: { fn: 'run', then: ['child'] },
    child: { fn: 'run' },
    orphan: { fn: 'run', then: ['orphan.child'] },
    'orphan.child': { fn: 'run' },
  },
  events: {
    '[bus] start': { entrypoint: 'first' },
  },
} as unknown as GraphConfig

const graph = parseGraph(config, {})

test('createTree starts at entrypoints and duplicates shared strategies', () => {
  const tree = createTree(graph)
  const mains = tree.duplicatesOf(graph.nodes.find(({ caption }) => caption === 'main')!.id)

  expect(tree.roots().map(({ caption }) => caption)).toEqual(['first', 'second'])
  expect(mains).toHaveLength(2)
  expect(tree.nodes().some(({ caption }) => caption === 'orphan')).toBe(false)
})

test('createTree appends unreachable strategies when withoutEntry is enabled', () => {
  const tree = createTree(graph, { withoutEntry: true })
  const entries = tree.roots().filter(({ kind }) => kind === 'entrypoint')
  const orphans = tree.nodes().filter(({ caption }) => caption === 'orphan')

  tree.layout()
  const lastEntryBottom = Math.max(...entries.map((node) => node.y))
  const orphan = orphans[0]!

  expect(tree.roots().map(({ caption }) => caption)).toEqual(['first', 'second', 'orphan'])
  expect(orphans).toHaveLength(1)
  expect(orphan.y).toBeGreaterThan(lastEntryBottom)
})

test('createTree marks strategies that entrypoints target', () => {
  const tree = createTree(graph)
  const mains = tree.duplicatesOf(graph.nodes.find(({ caption }) => caption === 'main')!.id)
  const child = tree.nodes().find(({ caption }) => caption === 'child')!

  expect(mains.every(({ entrypointTarget }) => entrypointTarget === true)).toBe(true)
  expect(child.entrypointTarget).toBeUndefined()
})

test('createTree relates edges to live tree nodes', () => {
  const tree = createTree(graph)
  const entry = tree.edges().find(({ kind }) => kind === 'entrypoint')!
  const main = entry.toNode
  const child = tree.children(main.id)[0]!

  expect(entry.fromNode.caption).toBe('first')
  expect(main.children.map(({ caption }) => caption)).toEqual(['child'])
  expect(child.caption).toBe('child')
  expect(child.parent?.id).toBe(main.id)

  tree.moveNode(main.id, 42, 24)
  expect(entry.toNode.x).toBe(42)
  expect(entry.toNode.y).toBe(24)
})

test('createTree lays nodes out from the tree roots', () => {
  const tree = createTree(graph)

  tree.layout()
  expect(tree.bounds()).toBeDefined()
  expect(tree.roots().every(({ x }) => x === 0)).toBe(true)
})
