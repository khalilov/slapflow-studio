import { type TreeNode } from '~/types'

export const nodeTitle = (node: TreeNode): string => {
  const { event, entrypoint, id, kind, originalId } = node

  if (kind === 'event') {
    return event?.binding ?? id
  }
  if (kind === 'entrypoint') {
    return entrypoint?.name ?? id
  }
  return originalId ?? id
}
