import { type GraphNode } from '~/types'

export const nodeRef = (node: GraphNode): string => {
  const { event, entrypoint, id, kind, originalId } = node

  if (kind === 'event') {
    return event?.binding ?? id
  }
  if (kind === 'entrypoint') {
    return entrypoint?.name ?? id
  }
  return originalId ?? id
}
