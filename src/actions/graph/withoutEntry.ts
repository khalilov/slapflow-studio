import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { type Context, type EditorCommand } from '~/types'

export const withoutEntry: Action<Context> = ({ context, input }) => {
  const { checked } = input as EditorCommand

  set(context, 'showWithoutEntry', checked === true)
}
