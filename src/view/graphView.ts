import { create, type App } from 'loomel'
import { cssStyle } from '../helpers/cssStyle'
import { GAP } from '../graph/layout'
import { findNode } from '../graph/ops'
import { type EditorState } from '../types'
import { EdgeLayer } from '../layer/edgeLayer'
import { NodeLayer } from '../layer/nodeLayer'

const SVG_NS = 'http://www.w3.org/2000/svg'

export class GraphView {
  private root: App<HTMLDivElement>
  private grid: App<HTMLDivElement>
  private world: App<HTMLDivElement>
  private nodes: NodeLayer
  private edges: EdgeLayer

  constructor() {
    this.root = create('div', {
      props: {
        className: 'graph-view',
        style: cssStyle({ position: 'fixed', inset: '0', zIndex: '1', overflow: 'hidden' }),
      },
    })
    this.grid = create('div', { props: { className: 'grid' } })
    this.world = create('div', { props: { className: 'world' } })
    const edgeLayer = document.createElementNS(SVG_NS, 'svg')
    edgeLayer.setAttribute('class', 'edges')
    const labelLayer = create('div', { props: { className: 'labels' } })
    const nodeLayer = create('div', { props: { className: 'nodes' } })
    const draft = document.createElementNS(SVG_NS, 'path')
    draft.style.fill = 'none'
    draft.style.strokeWidth = '2'
    draft.style.strokeDasharray = '6 4'
    draft.style.display = 'none'
    this.nodes = new NodeLayer(nodeLayer)
    this.edges = new EdgeLayer(edgeLayer, labelLayer, draft)
    this.world.node.append(edgeLayer, labelLayer.node, nodeLayer.node)
    this.root.node.append(this.grid.node, this.world.node)
    document.body.append(this.root.node)
  }

  get node(): HTMLElement {
    return this.root.node
  }

  render(state: EditorState): void {
    this.root.node.classList.toggle('panning', state.pointer.mode === 'pan')
    this.updateWorld(state)
    if (state.pointer.mode === 'move') {
      this.edges.hideDraft()
      const nodeId = state.pointer.nodeId
      const node = nodeId ? findNode(state.graph, nodeId) : undefined

      if (node) {
        this.nodes.updateNode(node, state)
        this.edges.updateForNode(state, node.id)
      }
      return
    }
    if (state.pointer.mode === 'pan') {
      this.edges.hideDraft()
      return
    }
    if (state.pointer.mode === 'link') {
      this.edges.updateDraft(state)
      return
    }
    this.renderFull(state)
  }

  private renderFull(state: EditorState): void {
    this.nodes.render(state.graph.nodes, state)
    this.edges.render(state)
  }

  private updateWorld(state: EditorState): void {
    this.world.set({
      style: cssStyle({
        transform: `translate(${state.view.x}px, ${state.view.y}px) scale(${state.view.zoom})`,
      }),
    })
    const tile = GAP * state.view.zoom
    this.grid.set({
      style: cssStyle({
        backgroundImage: 'radial-gradient(circle, #cbd0d6 1px, transparent 1.5px)',
        backgroundSize: `${tile}px ${tile}px`,
        backgroundPosition: `${state.view.x - tile / 2}px ${state.view.y - tile / 2}px`,
      }),
    })
  }
}
