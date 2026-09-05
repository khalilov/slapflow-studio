import { type BusBindings, type DomBindings, type Input } from 'slapflow'
import { type EditorBusEvents } from '../../types'
import { type InputScope } from './inputScope'
import { createPointerInput } from './pointerInput'
import { createWheelInput } from './wheelInput'

type RawBinding = { entrypoint: string }

const inputFor: Record<string, (scope: InputScope) => Input> = {
  'graph.pan-start': createPointerInput,
  'graph.pan-move': createPointerInput,
  'graph.pan-end': createPointerInput,
  'graph.zoom': createWheelInput,
}

export const withDomInputs = (events: Record<string, RawBinding>): DomBindings & BusBindings<EditorBusEvents> => {
  const result: Record<string, unknown> = {}

  for (const [key, binding] of Object.entries(events)) {
    const factory = inputFor[binding.entrypoint]
    result[key] = factory ? { ...binding, options: { input: factory } } : binding
  }
  return result as DomBindings & BusBindings<EditorBusEvents>
}
