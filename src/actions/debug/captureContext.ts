import { set } from 'objwalk'
import { type Context } from '~/types'

export const captureContext = ({ context }: { context: Context }): void => {
  set(window, 'slapflow', { context })
}
