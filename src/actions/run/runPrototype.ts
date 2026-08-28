import { type Action } from 'slapflow'
import { serializeGraph } from '../../graph/serialize'
import { buildRunPath } from '../../helpers/buildRunPath'
import { parseInput } from '../../helpers/parseInput'
import { runPrototype as runPrototypeEngine } from '../../run'
import { type EditorState } from '../../types'

export const runPrototype: Action<EditorState> = async ({ context, props }) => {
  const outcome = await runPrototypeEngine(
    serializeGraph(context.graph),
    props.entrypoint as string,
    parseInput(props.input as string)
  )

  context.runOutcome = outcome
  context.runPath = outcome.result?.trace ? buildRunPath(outcome.result.trace) : null
  context.needsRender = true
}
