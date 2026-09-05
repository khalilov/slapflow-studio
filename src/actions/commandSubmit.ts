import { type Action, type DomInput } from 'slapflow'
import { type Context } from '~/types'

export const commandSubmit: Action<Context> = ({ context, input }) => {
  const action = (input as DomInput).dataset?.action

  if (action) {
    context.bus.emit('editor.command', { type: 'command', name: `command.${action}` })
  }
}
