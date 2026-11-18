import { type Bus } from 'slapflow'
import { type EditorBusEvents } from '~/types'

export const handleWithoutEntryChange =
  ({ bus }: { bus: Bus<EditorBusEvents> }) =>
  (event: Event): void => {
    const { checked } = event.target as HTMLInputElement

    bus.emit('editor.command', { name: 'command.graph.without-entry', checked })
  }
