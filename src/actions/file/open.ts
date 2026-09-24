import { merge, set } from 'objwalk'
import { type Action } from 'slapflow'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { type GraphConfig } from '~/shared/types'
import { type Context } from '~/types'

export const openProject: Action<Context> = ({ context, props }) => {
  const config = props.config as GraphConfig

  merge(context, { project: undefined, selected: undefined, selectedNodeId: undefined })
  set(context, 'config', config)
  set(context, 'model', parseGraph(config, {}))
}
