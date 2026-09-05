import { type Bus } from 'slapflow'
import { parseJson } from '~/helpers/parseJson'
import { type GraphConfig } from '~/types'

export const handleFileChange =
  (context: { bus: Bus }) =>
  (event: Event): void => {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (file) {
      void file.text().then((text) => {
        try {
          const config = parseJson<GraphConfig>(text)
          context.bus.emit('editor.command', { name: 'command.file.open', original: text, config })
        } catch (error) {
          console.error(error)
        }
      })
    }
    input.value = ''
  }
