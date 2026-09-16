import { type Bus } from 'slapflow'
import { parseJson } from '~/helpers/parseJson'
import { type EditorBusEvents } from '~/types'
import { type GraphConfig } from '~/shared/types'

export const handleFileChange =
  (context: { bus: Bus<EditorBusEvents> }) =>
  (event: Event): void => {
    const { bus } = context
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (file) {
      void file.text().then((text) => {
        try {
          const config = parseJson<GraphConfig>(text)

          bus.emit('editor.command', { name: 'command.file.open', original: text, config })
        } catch (error) {
          console.error(error)
        }
      })
    }
    input.value = ''
  }
