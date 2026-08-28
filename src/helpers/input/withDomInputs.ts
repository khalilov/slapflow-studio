import { type BusBindings, type DomBindings, type Input } from 'slapflow'
import { type EditorBusEvents } from '../../types'
import { type InputScope } from './inputScope'
import { createKeyInput } from './keyInput'
import { createPointerInput } from './pointerInput'
import { createWheelInput } from './wheelInput'

type RawBinding = { entrypoint: string }

const inputFor: Record<string, (canvas: HTMLElement) => (scope: InputScope) => Input> = {
  'ev.pointerdown': createPointerInput,
  'ev.pointermove': createPointerInput,
  'ev.pointerup': createPointerInput,
  'ev.wheel': createWheelInput,
  'ev.keydown': createKeyInput,
}

export const withDomInputs = (
  events: Record<string, RawBinding>,
  canvas: HTMLElement
): DomBindings & BusBindings<EditorBusEvents> => {
  const result: Record<string, unknown> = {}

  for (const [key, binding] of Object.entries(events)) {
    const factory = inputFor[binding.entrypoint]
    result[key] = factory ? { ...binding, options: { input: factory(canvas) } } : binding
  }
  return result as DomBindings & BusBindings<EditorBusEvents>
}
