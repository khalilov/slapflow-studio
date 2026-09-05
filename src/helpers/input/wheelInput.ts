import { type WheelInput } from '../../types'
import { type InputScope } from './inputScope'

export const createWheelInput = ({ event }: InputScope): WheelInput => {
  const wheelEvent = event as WheelEvent
  return { x: wheelEvent.clientX, y: wheelEvent.clientY, deltaY: wheelEvent.deltaY }
}
