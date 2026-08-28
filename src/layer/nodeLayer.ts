import { create, type App } from 'loomel'
import { cssStyle } from '../helpers/cssStyle'
import { nodeEntrypointNames } from '../graph/ops'
import { type EditorState, type GraphNode } from '../types'

export class NodeLayer {
  private layer: App<HTMLDivElement>
  private els = new Map<string, App<HTMLDivElement>>()

  constructor(layer: App<HTMLDivElement>) {
    this.layer = layer
  }

  render(nodes: GraphNode[], state: EditorState): void {
    this.els.clear()
    this.layer.replace(...nodes.map((node) => this.nodeElement(node, state)))
  }

  updateNode(node: GraphNode, state: EditorState): void {
    const el = this.els.get(node.id)

    if (el) {
      const className = this.nodeClassName(node, state)

      if (el.node.className !== className) {
        el.set({ className })
      }
      el.set({ style: cssStyle({ left: `${node.x}px`, top: `${node.y}px` }) })
    }
  }

  private nodeClassName(node: GraphNode, state: EditorState): string {
    const selected = state.selection?.type === 'node' && state.selection.id === node.id
    const run = state.runPath?.nodes.has(node.id)
    const isEntry = nodeEntrypointNames(node).length > 0
    return ['node', selected && 'selected', run && 'run', isEntry && 'entry'].filter(Boolean).join(' ')
  }

  private nodeElement(node: GraphNode, state: EditorState): App<HTMLDivElement> {
    const className = this.nodeClassName(node, state)
    const entrypointNames = nodeEntrypointNames(node)
    const isEntry = entrypointNames.length > 0
    const el = create('div', {
      props: {
        className,
        dataset: { nodeId: node.id },
        style: cssStyle({ left: `${node.x}px`, top: `${node.y}px` }),
      },
      children: [
        create('div', { props: { className: 'node-title', textContent: node.id } }),
        create('div', { props: { className: 'node-fn', textContent: node.strategy.fn ?? '' } }),
        ...(isEntry
          ? [create('div', { props: { className: 'node-entry', textContent: `entry: ${entrypointNames.join(', ')}` } })]
          : []),
        create('div', { props: { className: 'port then', dataset: { port: 'then' } } }),
        create('div', { props: { className: 'port catch', dataset: { port: 'catch' } } }),
      ],
    })
    this.els.set(node.id, el)
    return el
  }
}
