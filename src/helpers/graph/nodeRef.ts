import { type GraphNode } from '~/types'

export const nodeRef = (node: GraphNode): string => {
  const { caption, entrypoint, kind } = node

  if (kind === 'entrypoint') {
    return entrypoint?.name ?? caption
  }
  return caption
}
