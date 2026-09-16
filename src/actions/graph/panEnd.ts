import { set } from 'objwalk'
import { type Action } from 'slapflow'
import { cn } from '~/helpers/cn'
import { type Context } from '~/types'

export const panEnd: Action<Context> = ({ context }) => {
  const { drag, dragging, playground, tree } = context

  if (drag) {
    set(context, 'drag.active', false)
  }
  playground?.root.set({ className: cn(['playground.base']) })
  set(context, 'dragging', undefined)
  if (dragging && tree) {
    tree.nodes[dragging.nodeId]?.update?.()
  }
}
