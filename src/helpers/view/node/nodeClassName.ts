import { cn } from '~/helpers/cn'
import { type TreeNode } from '~/types'

export const nodeClassName = (node: TreeNode, selected: boolean, dragging: boolean): string => {
  const parts = ['node.base', `node._${node.kind}`]

  if (selected) {
    parts.push('node._selected')
  }
  if (dragging) {
    parts.push('node._dragging')
  }
  return cn(parts)
}
