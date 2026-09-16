import { merge, set } from 'objwalk'
import { type Action } from 'slapflow'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { type Context } from '~/types'

export const projectNew: Action<Context> = ({ context }) => {
  merge(context, { project: undefined, config: undefined, selected: undefined, selectedNodeId: undefined })
  set(context, 'model', parseGraph({ strategies: {} }, {}))
}
