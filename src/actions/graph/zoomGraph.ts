import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { MAX_ZOOM, MIN_ZOOM, ZOOM_STEP } from '~/helpers/graph/layout'
import { type Context, type WheelInput } from '~/types'

export const zoomGraph: Action<Context> = ({ context, input }) => {
  const { x, y, deltaY } = input as WheelInput
  const { camera } = context
  const oldZoom = camera.zoom
  const direction = deltaY === 0 ? 0 : deltaY < 0 ? 1 : -1
  const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((oldZoom + direction * ZOOM_STEP).toFixed(2))))

  set(context, 'camera.x', x - (x - camera.x) * (newZoom / oldZoom))
  set(context, 'camera.y', y - (y - camera.y) * (newZoom / oldZoom))
  set(context, 'camera.zoom', newZoom)
}
