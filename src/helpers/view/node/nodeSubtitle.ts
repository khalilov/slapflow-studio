import { type TreeNode } from '~/types'

export const nodeSubtitle = (node: TreeNode): string => {
  const { entrypoint, event, kind, strategy } = node

  if (kind === 'event') {
    return `→ ${event?.entrypoint ?? ''}`
  }
  if (kind === 'entrypoint') {
    return `→ ${entrypoint?.target ?? ''}`
  }
  return strategy ? `fn: ${strategy.fn}` : ''
}
