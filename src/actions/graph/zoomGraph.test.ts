import { expect, test } from 'bun:test'
import { zoomGraph } from '~/actions/graph/zoomGraph'
import { type Context } from '~/types'

test('zoomGraph uses 0.05 steps inside the 0.05–1 range', () => {
  const context = { camera: { x: 0, y: 0, zoom: 1 } } as Context

  zoomGraph({ context, input: { x: 100, y: 100, deltaY: 1 } } as never)
  expect(context.camera).toEqual({ x: 5, y: 5, zoom: 0.95 })

  context.camera.zoom = 0.05
  zoomGraph({ context, input: { x: 100, y: 100, deltaY: 1 } } as never)
  expect(context.camera.zoom).toBe(0.05)

  context.camera.zoom = 1
  zoomGraph({ context, input: { x: 100, y: 100, deltaY: -1 } } as never)
  expect(context.camera.zoom).toBe(1)
})
