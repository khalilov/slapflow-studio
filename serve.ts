import { staticPlugin } from '@elysiajs/static'
import { Elysia, t } from 'elysia'
import { resolve, sep } from 'node:path'
import { type Project } from './src/shared/types'
import { parseArgs } from './src/server/args'
import { buildProject, type Snapshot } from './src/server/buildProject'

const BUILD_DIR = resolve('./build')
const config = parseArgs(process.argv.slice(2))
const state: { project?: Project; snapshot: Snapshot } = { snapshot: new Map() }

const rebuild = async (): Promise<Project> => {
  const result = await buildProject(config)

  state.project = result.project
  state.snapshot = result.snapshot
  return result.project
}

const app = new Elysia()
  .get('/', () => Bun.file(resolve(BUILD_DIR, 'index.html')))
  .get('/api/project', () => state.project ?? rebuild())
  .post('/api/refresh', () => rebuild())
  .put(
    '/api/action',
    async ({ body, set }) => {
      const file = resolve(body.file)

      if (!file.startsWith(config.actions + sep)) {
        set.status = 400
        return { error: 'файл за пределами каталога actions' }
      }
      await Bun.write(file, body.code)
      return rebuild()
    },
    { body: t.Object({ file: t.String(), code: t.String() }) }
  )
  .use(staticPlugin({ assets: BUILD_DIR, prefix: '/', directive: 'no-store', maxAge: null }))

if (!(await Bun.file(resolve(BUILD_DIR, 'index.html')).exists())) {
  console.error('Нет ./build — сначала выполните `bun run build`')
  process.exit(1)
}

await rebuild()
await app.listen(config.port)
console.log(`Server started at http://localhost:${config.port}`)
console.log(`Workspace: ${config.workspace}`)
