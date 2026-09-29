import { type Action } from 'slapflow'
import { DETAIL_FULL_ZOOM, GAP, GRID_MIN_ZOOM } from '~/helpers/graph/layout'
import { type Context } from '~/types'

export const updateTransform: Action<Context> = ({ context }) => {
  const { camera, playground } = context

  if (!playground) {
    return
  }
  const { root, world } = playground
  const tile = GAP * camera.zoom

  world.style({
    transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.zoom})`,
  })
  root.style({
    backgroundImage: camera.zoom >= GRID_MIN_ZOOM ? '' : 'none',
    backgroundSize: `${tile}px ${tile}px`,
    backgroundPosition: `${camera.x - tile / 2}px ${camera.y - tile / 2}px`,
  })
  root.data('detail', camera.zoom >= DETAIL_FULL_ZOOM ? 'full' : camera.zoom >= GRID_MIN_ZOOM ? 'compact' : 'hidden')
}
