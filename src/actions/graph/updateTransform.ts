import type { root } from 'postcss'
import { type Action } from 'slapflow'
import { GAP, GRID_MIN_ZOOM } from '~/graph/layout'
import { cssStyle } from '~/helpers/cssStyle'
import { type Context } from '~/types'

export const updateTransform: Action<Context> = ({ context }) => {
  const graphView = context.graphView

  graphView?.world.set({
    style: cssStyle({
      transform: `translate(${context.camera.x}px, ${context.camera.y}px) scale(${context.camera.zoom})`,
    }),
  })
  if (graphView) {
    const tile = GAP * context.camera.zoom

    graphView.root.node.style.backgroundImage = context.camera.zoom >= GRID_MIN_ZOOM ? '' : 'none'
    graphView.root.node.style.backgroundSize = `${tile}px ${tile}px`
    graphView.root.node.style.backgroundPosition = `${context.camera.x - tile / 2}px ${context.camera.y - tile / 2}px`
  }
}
