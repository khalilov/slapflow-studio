import { type Action } from 'slapflow'
import { MAX_ZOOM, MIN_ZOOM, ZOOM_STEP } from '~/graph/layout'
import { type Context, type WheelInput } from '~/types'

export const zoomGraph: Action<Context> = ({ context, input }) => {
  const { x, y, deltaY } = input as WheelInput
  const oldZoom = context.camera.zoom
  const direction = deltaY === 0 ? 0 : deltaY < 0 ? 1 : -1
  const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((oldZoom + direction * ZOOM_STEP).toFixed(2))))

  context.camera.x = x - (x - context.camera.x) * (newZoom / oldZoom)
  context.camera.y = y - (y - context.camera.y) * (newZoom / oldZoom)
  context.camera.zoom = newZoom
}
