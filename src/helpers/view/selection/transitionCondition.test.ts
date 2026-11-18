import { expect, test } from 'bun:test'
import { type GraphConfig } from '~/shared/types'
import { transitionCondition } from './transitionCondition'

const config: GraphConfig = {
  strategies: { 'auth.login': { fn: 'core.noop' } },
  guards: { 'session-exists': ['truthy', '$context.session'] },
}

test('transitionCondition returns undefined for plain next targets', () => {
  expect(transitionCondition(config, 'auth.login')).toBeUndefined()
  expect(transitionCondition(config, { strategy: 'auth.login' })).toBeUndefined()
})

test('transitionCondition resolves guard names into their expressions', () => {
  expect(transitionCondition(config, { strategy: 'auth.login', when: ['guard', 'session-exists'] })).toBe(
    'session-exists → ["truthy","$context.session"]'
  )
  expect(transitionCondition(config, { strategy: 'auth.login', when: ['guard', 'unknown-guard'] })).toBe(
    'unknown-guard'
  )
})

test('transitionCondition renders composite and literal when expressions', () => {
  expect(transitionCondition(config, { strategy: 'auth.login', when: ['and', ['truthy', '$a']] })).toBe(
    `[\n  "and",\n  [\n    "truthy",\n    "$a"\n  ]\n]`
  )
  expect(transitionCondition(config, { strategy: 'auth.login', when: false })).toBe('false')
})
