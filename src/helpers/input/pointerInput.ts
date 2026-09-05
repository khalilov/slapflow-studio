import { type PointerInput } from '../../types'
import { type InputScope } from './inputScope'

export const createPointerInput = ({ event }: InputScope): PointerInput => {
  const pointerEvent = event as PointerEvent
  return { x: pointerEvent.clientX, y: pointerEvent.clientY, target: event.target }
}
