import { parseGraph } from '~/helpers/graph/parseGraph'
import { type Context } from '~/types'

export const createEditorState = (): Pick<Context, 'graph'> => ({
  graph: parseGraph({ strategies: {} }, {}),
})
