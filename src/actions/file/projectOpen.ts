import { type Action } from 'slapflow'
import { merge, set } from 'objwalk'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { type Context, type GraphConfig } from '~/types'

export const projectOpen: Action<Context> = ({ context, props }) => {
  const config = props.config as GraphConfig

  set(context, 'state.file', { original: props.original, parsed: config })
  merge(context, { graph: parseGraph(config, {}) })
}
