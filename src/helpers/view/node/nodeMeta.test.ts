import { expect, test } from 'bun:test'
import { nodeMeta } from './nodeMeta'

test('nodeMeta formats guard, composite when, mode and props count', () => {
  expect(nodeMeta({ fn: 'core.noop', when: ['guard', 'colony-scoped'] })).toEqual({
    when: 'colony-scoped',
    mode: 'sequence',
  })
  expect(nodeMeta({ fn: 'core.noop', when: ['and', ['truthy', '$a'], ['eq', '$b', 1], ['guard', 'g']] })).toEqual({
    when: 'and·3',
    mode: 'sequence',
  })
  expect(
    nodeMeta({ fn: 'core.noop', when: ['ensure', ['exists', '$a']], mode: 'selector', props: { a: 1, b: 2 } })
  ).toEqual({
    when: 'ensure',
    mode: 'selector',
    props: 2,
  })
  expect(nodeMeta({ fn: 'core.noop', mode: 'parallel' })).toEqual({ mode: 'parallel' })
})
