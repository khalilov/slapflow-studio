import { type Action } from 'slapflow'
import { type EditorState, type WheelInput } from '../../types'

export const zoom: Action<EditorState> = ({ context, input }) => {
  const event = input as WheelInput
  const factor = Math.exp(-event.deltaY * 0.001)
  const nextZoom = Math.min(2.5, Math.max(0.2, context.view.zoom * factor))
  const k = nextZoom / context.view.zoom

  context.view.x = event.x - (event.x - context.view.x) * k
  context.view.y = event.y - (event.y - context.view.y) * k
  context.view.zoom = nextZoom
  context.needsRender = true
}
