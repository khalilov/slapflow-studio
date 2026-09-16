import { type Action, type DomInput } from 'slapflow'
import { type Context } from '~/types'

export const commandSubmit: Action<Context> = ({ context, input }) => {
  const { bus } = context
  const action = (input as DomInput).dataset?.action

  if (action) {
    bus.emit('editor.command', { type: 'command', name: `command.${action}` })
  }
}
