import { create, type App } from 'loomel'
import { cssStyle } from '../helpers/cssStyle'
import { NODE_H, NODE_W } from '../graph/layout'
import { findNode } from '../graph/ops'
import { curveD } from '../helpers/curveD'
import { edgeGeometry } from '../helpers/edgeGeometry'
import { type EdgeKind, type EditorState, type GraphEdge } from '../types'

const SVG_NS = 'http://www.w3.org/2000/svg'

const linkColor: Record<EdgeKind, string> = {
  then: '#2563eb',
  catch: '#dc2626',
}

type EdgeElements = {
  hit: SVGPathElement
  visual: SVGPathElement
  arrow: SVGPathElement
}

export class EdgeLayer {
  private layer: SVGSVGElement
  private labels: App<HTMLDivElement>
  private draft: SVGPathElement
  private els = new Map<string, EdgeElements>()
  private labelEls = new Map<string, App<HTMLDivElement>>()

  constructor(layer: SVGSVGElement, labels: App<HTMLDivElement>, draft: SVGPathElement) {
    this.layer = layer
    this.labels = labels
    this.draft = draft
  }

  render(state: EditorState): void {
    this.els.clear()
    this.labelEls.clear()
    this.layer.replaceChildren(...this.edgeElements(state))
    this.layer.append(this.draft)
    this.labels.replace(...this.labelElements(state))
    this.draft.style.display = 'none'
  }

  updateForNode(state: EditorState, nodeId: string): void {
    for (const edge of state.graph.edges) {
      if (edge.from === nodeId || edge.to === nodeId) {
        this.updateEdge(edge, state)
      }
    }
  }

  updateDraft(state: EditorState): void {
    const nodeId = state.pointer.nodeId
    const node = nodeId ? findNode(state.graph, nodeId) : undefined
    const target = state.pointer.linkTarget

    if (node && target) {
      const start = { x: node.x + NODE_W, y: node.y + NODE_H / 2 }
      this.draft.setAttribute('d', curveD(start, target))
      this.draft.style.stroke = linkColor[state.pointer.linkKind ?? 'then']
      this.draft.style.display = ''
    } else {
      this.draft.style.display = 'none'
    }
  }

  hideDraft(): void {
    this.draft.style.display = 'none'
  }

  private updateEdge(edge: GraphEdge, state: EditorState): void {
    const from = findNode(state.graph, edge.from)
    const to = findNode(state.graph, edge.to)
    const refs = this.els.get(edge.id)
    const label = this.labelEls.get(edge.id)

    if (from && to && refs) {
      const geo = edgeGeometry(edge, from, to)
      refs.hit.setAttribute('d', geo.d)
      refs.visual.setAttribute('d', geo.d)
      refs.arrow.setAttribute('d', geo.arrow)
      if (label) {
        label.set({ style: cssStyle({ left: `${geo.mid.x}px`, top: `${geo.mid.y}px` }) })
      }
    }
  }

  private edgeElements(state: EditorState): SVGElement[] {
    const elements: SVGElement[] = []
    for (const edge of state.graph.edges) {
      const from = findNode(state.graph, edge.from)
      const to = findNode(state.graph, edge.to)
      if (!from || !to) {
        continue
      }
      const geo = edgeGeometry(edge, from, to)
      const selected = state.selection?.type === 'edge' && state.selection.id === edge.id
      const run = state.runPath?.edges.has(`${edge.from}->${edge.to}`)
      const color = run ? '#f59e0b' : selected ? '#2563eb' : linkColor[edge.kind]
      const width = run || selected ? 3 : 2

      const hit = this.path(geo.d, {
        stroke: 'transparent',
        strokeWidth: 12,
        dataEdge: edge.id,
        pointerEvents: 'stroke',
      })
      const visual = this.path(geo.d, { stroke: color, strokeWidth: width })
      const arrow = document.createElementNS(SVG_NS, 'path')
      arrow.setAttribute('d', geo.arrow)
      arrow.style.fill = color
      arrow.style.stroke = 'none'
      this.els.set(edge.id, { hit, visual, arrow })
      elements.push(hit, visual, arrow)
    }
    return elements
  }

  private path(
    d: string,
    opts: { stroke: string; strokeWidth: number; dataEdge?: string; pointerEvents?: string }
  ): SVGPathElement {
    const path = document.createElementNS(SVG_NS, 'path')
    path.setAttribute('d', d)
    path.style.stroke = opts.stroke
    path.style.strokeWidth = String(opts.strokeWidth)
    path.style.fill = 'none'
    if (opts.dataEdge) {
      path.setAttribute('data-edge-id', opts.dataEdge)
    }
    if (opts.pointerEvents) {
      path.style.pointerEvents = opts.pointerEvents
    }
    return path
  }

  private labelElements(state: EditorState): App<HTMLDivElement>[] {
    const labels: App<HTMLDivElement>[] = []
    for (const edge of state.graph.edges) {
      const from = findNode(state.graph, edge.from)
      const to = findNode(state.graph, edge.to)
      if (!from || !to) {
        continue
      }
      const geo = edgeGeometry(edge, from, to)
      const label = create('div', {
        props: {
          className: 'edge-label',
          textContent: edge.when ? `when ${JSON.stringify(edge.when)}` : edge.kind,
          style: cssStyle({ left: `${geo.mid.x}px`, top: `${geo.mid.y}px`, color: linkColor[edge.kind] }),
        },
      })
      this.labelEls.set(edge.id, label)
      labels.push(label)
    }
    return labels
  }
}
