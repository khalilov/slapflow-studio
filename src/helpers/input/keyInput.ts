import { type KeyInput } from '../../types'
import { type InputScope } from './inputScope'

export const createKeyInput =
  () =>
  ({ event }: InputScope): KeyInput => {
    const keyEvent = event as KeyboardEvent
    if ((keyEvent.metaKey || keyEvent.ctrlKey) && keyEvent.key.toLowerCase() === 'z') {
      keyEvent.preventDefault()
    }
    return { key: keyEvent.key, metaKey: keyEvent.metaKey, ctrlKey: keyEvent.ctrlKey, shiftKey: keyEvent.shiftKey }
  }
