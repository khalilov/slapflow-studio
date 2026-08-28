import { type EdgeKind } from '../types'
import { type Hit } from '../types'

export const computeHit = (target: EventTarget | null): Hit => {
  const element = target instanceof Element ? target : null
  const nodeEl = element?.closest<HTMLElement>('[data-node-id]')

  if (nodeEl) {
    const port = element?.closest<HTMLElement>('[data-port]')

    if (port) {
      return { type: 'port', nodeId: nodeEl.dataset.nodeId ?? '', kind: port.dataset.port as EdgeKind }
    }
    return { type: 'node', id: nodeEl.dataset.nodeId ?? '' }
  }
  const edgeEl = element?.closest<HTMLElement>('[data-edge-id]')

  if (edgeEl) {
    return { type: 'edge', id: edgeEl.dataset.edgeId ?? '' }
  }
  return { type: 'background' }
}
