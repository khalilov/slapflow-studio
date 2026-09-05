import { type Action } from 'slapflow'
import { merge } from 'objwalk'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { type Context } from '~/types'

export const projectNew: Action<Context> = ({ context }) => {
  merge(context, { graph: parseGraph({ strategies: {} }, {}) })
}
