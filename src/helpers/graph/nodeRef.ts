import { type GraphNode } from '~/types'

export const nodeRef = (node: GraphNode): string => {
  const { caption, event, entrypoint, kind } = node

  if (kind === 'event') {
    return event?.binding ?? caption
  }
  if (kind === 'entrypoint') {
    return entrypoint?.name ?? caption
  }
  return caption
}
