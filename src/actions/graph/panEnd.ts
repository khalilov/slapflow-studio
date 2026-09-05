import { type Action } from 'slapflow'
import { type Context } from '~/types'

export const panEnd: Action<Context> = ({ context }) => {
  if (context.drag) {
    context.drag.active = false
  }
  context.nodeDrag = undefined
}
