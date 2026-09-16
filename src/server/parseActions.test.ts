import { expect, test } from 'bun:test'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parseActions } from '~/server/parseActions'

test('parseActions maps fn names to imported action files', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'slapflow-actions-'))

  try {
    await writeFile(join(dir, 'select.ts'), 'export const gameSelect = () => {}\n')
    await writeFile(
      join(dir, 'index.ts'),
      [
        "import { type Action } from 'slapflow'",
        "import { gameSelect } from './select'",
        '',
        'export const ACTIONS: Record<string, Action<unknown>> = {',
        "  'game.select': gameSelect,",
        '}',
      ].join('\n')
    )

    const actions = await parseActions(dir)

    expect(actions['game.select']?.file).toBe(join(dir, 'select.ts'))
    expect(actions['game.select']?.code).toContain('gameSelect')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('parseActions handles default export with shorthand entries', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'slapflow-actions-'))

  try {
    await writeFile(join(dir, 'render.ts'), 'export const renderView = () => {}\n')
    await writeFile(
      join(dir, 'index.ts'),
      ["import { renderView } from './render'", '', 'export default {', '  renderView,', '}'].join('\n')
    )

    const actions = await parseActions(dir)

    expect(actions.renderView?.file).toBe(join(dir, 'render.ts'))
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
