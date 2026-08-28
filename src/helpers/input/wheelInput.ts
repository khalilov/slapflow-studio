import { type WheelInput } from '../../types'
import { type InputScope } from './inputScope'

export const createWheelInput =
  (canvas: HTMLElement) =>
  ({ event }: InputScope): WheelInput => {
    const wheelEvent = event as WheelEvent
    const rect = canvas.getBoundingClientRect()
    return { x: wheelEvent.clientX - rect.left, y: wheelEvent.clientY - rect.top, deltaY: wheelEvent.deltaY }
  }
