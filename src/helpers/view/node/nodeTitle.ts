import { type TreeNode } from '~/types'

export const nodeTitle = (node: TreeNode): string => {
  const { caption, entrypoint, kind } = node

  if (kind === 'entrypoint') {
    return entrypoint?.name ?? caption
  }
  return caption
}
