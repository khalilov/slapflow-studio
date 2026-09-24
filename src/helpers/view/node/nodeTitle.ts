import { type TreeNode } from '~/types'

export const nodeTitle = (node: TreeNode): string => {
  const { caption, event, entrypoint, kind } = node

  if (kind === 'event') {
    return event?.binding ?? caption
  }
  if (kind === 'entrypoint') {
    return entrypoint?.name ?? caption
  }
  return caption
}
