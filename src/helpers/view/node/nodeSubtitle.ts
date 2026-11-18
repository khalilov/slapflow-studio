import { type TreeNode } from '~/types'

export const nodeSubtitle = (node: TreeNode): string => {
  const { entrypoint, kind, strategy } = node

  if (kind === 'entrypoint') {
    return `→ ${entrypoint?.target ?? ''}`
  }
  return strategy ? `fn: ${strategy.fn}` : ''
}
