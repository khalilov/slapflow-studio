import { type Action } from 'slapflow'
import { serializeGraph } from '~/helpers/graph/serializeGraph'
import { saveAsFile } from '~/helpers/saveAsFile'
import { type Context } from '~/types'

export const projectExport: Action<Context> = ({ context }) => {
  saveAsFile('cfb-config.json', serializeGraph(context.graph))
}
