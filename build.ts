import Bun, { type BuildOutput, type Server } from 'bun'
import { cp, rm } from 'node:fs/promises'
import postcss from 'postcss'
import tailwindcss from '@tailwindcss/postcss'
import ServeStatic from 'serve-static-bun'

const buildOnly = process.argv.includes('--build-only')

const compileStyles = async (): Promise<void> => {
  const input = await Bun.file('./src/styles.css').text()
  const result = await postcss([tailwindcss()]).process(input, { from: './src/styles.css' })
  await Bun.write('./build/app.css', result.css)
}

const build = async (): Promise<BuildOutput> => {
  await rm('./build', { recursive: true, force: true })
  await cp('./src/public', './build', { recursive: true })
  await compileStyles()
  const result = await Bun.build({
    outdir: './build',
    entrypoints: ['./src/app.ts'],
    naming: '[name].js',
    target: 'browser',
    format: 'esm',
    splitting: true,
    minify: false,
    publicPath: '/',
    sourcemap: 'external',
  })

  if (!result.success) {
    throw new AggregateError(
      result.logs.map((message) => new Error(message.message)),
      'Не удалось собрать приложение'
    )
  }
  return result
}

const serve = async (): Promise<Server<undefined>> => {
  const port = Number(process.env.PORT ?? 5173)
  if (!Number.isSafeInteger(port) || port < 1 || port > 65_535) {
    throw new Error('PORT должен быть корректным TCP-портом')
  }

  const root = await Bun.file('./build/index.html').text()
  const staticHandler = ServeStatic('./build', {
    headers: {
      'Cache-Control': 'no-store',
    },
  })
  const server = Bun.serve({
    port,
    async fetch(request): Promise<Response> {
      const response = await staticHandler(request)
      return response.status === 404
        ? new Response(root, {
            headers: {
              'Cache-Control': 'no-store',
              'Content-Type': 'text/html',
            },
          })
        : response
    },
    error(error): Response {
      return new Response(error.message, { status: 500 })
    },
  })

  console.log(`Server started at http://localhost:${server.port}`)
  return server
}

await build()
if (!buildOnly) {
  await serve()
}
