import { cn } from '~/helpers/cn'
import { type TreeNode } from '~/types'

export const nodeClassName = (node: TreeNode, selected: boolean, dragging: boolean, dimmed: boolean): string => {
  const parts = ['node.base', `node._${node.kind}`]

  if (node.entrypointTarget) {
    parts.push('node._entrypointTarget')
  }
  if (selected) {
    parts.push('node._selected')
  }
  if (dragging) {
    parts.push('node._dragging')
  }
  if (dimmed) {
    parts.push('node._dimmed')
  }
  return cn(parts)
}
