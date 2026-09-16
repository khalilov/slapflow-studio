import Bun, { type BuildOutput } from 'bun'
import { watch } from 'node:fs'
import { rm, stat } from 'node:fs/promises'
import { join } from 'node:path'
import postcss from 'postcss'
import tailwindcss from '@tailwindcss/postcss'

const watchMode = process.argv.includes('--watch')

const copyPublic = async (): Promise<void> => {
  const glob = new Bun.Glob('**/*')

  for await (const relative of glob.scan({ cwd: './src/public', onlyFiles: true })) {
    await Bun.write(join('./build', relative), Bun.file(join('./src/public', relative)))
  }
}

const compileStyles = async (): Promise<void> => {
  const input = await Bun.file('./src/styles.css').text()
  const result = await postcss([tailwindcss()]).process(input, { from: './src/styles.css' })
  await Bun.write('./build/app.css', result.css)
}

const build = async (): Promise<BuildOutput> => {
  await rm('./build', { recursive: true, force: true })
  await copyPublic()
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
      'Build failed'
    )
  }
  return result
}

const signature = async (): Promise<string> => {
  const glob = new Bun.Glob('**/*')
  const parts: string[] = []

  for await (const relative of glob.scan({ cwd: './src', onlyFiles: true })) {
    const info = await stat(join('./src', relative))

    parts.push(`${relative}:${info.mtimeMs}:${info.size}`)
  }
  return parts.sort().join('|')
}

const startWatch = async (): Promise<void> => {
  let timer: ReturnType<typeof setTimeout> | undefined
  let last = await signature()

  const run = async (): Promise<void> => {
    timer = undefined
    const next = await signature()

    if (next === last) {
      return
    }
    try {
      await build()
      last = next
      console.log('Done!')
    } catch (error) {
      console.error(error)
    }
  }
  const schedule = (): void => {
    if (timer !== undefined) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => void run(), 300)
  }

  watch('./src', { recursive: true }, schedule)
  console.log('Watching for ./src')
}

await build()
if (watchMode) {
  await startWatch()
}
