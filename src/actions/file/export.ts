import { type Action } from 'slapflow'
import { serializeGraph } from '~/helpers/graph/serializeGraph'
import { saveAsFile } from '~/helpers/saveAsFile'
import { type Context } from '~/types'

export const exportProject: Action<Context> = ({ context }) => {
  const { model } = context

  saveAsFile('cfb-config.json', serializeGraph(model))
}
