import { type PointerInput } from '../../types'
import { type InputScope } from './inputScope'

export const createPointerInput =
  (canvas: HTMLElement) =>
  ({ event }: InputScope): PointerInput => {
    const pointerEvent = event as PointerEvent
    const rect = canvas.getBoundingClientRect()
    return { x: pointerEvent.clientX - rect.left, y: pointerEvent.clientY - rect.top, target: event.target }
  }
