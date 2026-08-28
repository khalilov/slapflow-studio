import { create, type App } from 'loomel'
import { findEdge, findNode } from '../graph/ops'
import { handleEdgeChange, handleNodeChange } from '../helpers/handlers'
import { captureFocus, restoreFocus } from '../helpers/focus'
import { renderEdgeForm, renderNodeForm } from '../helpers/forms'
import { type EditorCmd, type EditorState } from '../types'

export class SelectionView {
  private root: App<HTMLDivElement>
  private state: EditorState
  private dispatch: (event: EditorCmd) => void

  constructor(state: EditorState, dispatch: (event: EditorCmd) => void) {
    this.state = state
    this.dispatch = dispatch
    this.root = create('div', { props: { className: 'view selection-view' } })
    this.root.node.style.display = 'none'
    document.body.append(this.root.node)
    this.bind()
  }

  render(): void {
    const selectedNode =
      this.state.selection?.type === 'node' ? findNode(this.state.graph, this.state.selection.id) : undefined
    const selectedEdge =
      this.state.selection?.type === 'edge' ? findEdge(this.state.graph, this.state.selection.id) : undefined
    const content = selectedNode
      ? renderNodeForm(selectedNode)
      : selectedEdge
        ? renderEdgeForm(selectedEdge)
        : undefined

    if (!content) {
      this.root.node.style.display = 'none'
      return
    }
    const focus = captureFocus(this.root.node)
    this.root.node.style.display = 'flex'
    this.root.replace(
      create('div', {
        props: { className: 'section' },
        children: [create('h2', { props: { textContent: 'Selection' } }), content],
      })
    )
    restoreFocus(this.root.node, focus)
  }

  private bind(): void {
    this.root.node.addEventListener('click', (event) => {
      const el = (event.target as HTMLElement).closest<HTMLElement>('[data-act]')
      if (!el) {
        return
      }
      if (el.dataset.act === 'remove') {
        this.dispatch({ type: 'cmd', name: 'removeSelected' })
        return
      }
      if (el.dataset.act === 'entrypoint') {
        const entrypointName = (this.root.query('#entrypoint-name') as HTMLInputElement | null)?.value.trim()
        const id = this.state.selection?.type === 'node' ? this.state.selection.id : undefined
        if (entrypointName && id) {
          this.dispatch({ type: 'cmd', name: 'toggleEntrypoint', id, entrypointName })
        }
      }
    })

    this.root.node.addEventListener('change', (event) => {
      const target = event.target as HTMLElement
      const nodeKey = target.closest<HTMLElement>('[data-node]')?.dataset.node
      if (nodeKey) {
        handleNodeChange(this.state, this.dispatch, nodeKey, target)
        return
      }
      const edgeKey = target.closest<HTMLElement>('[data-edge]')?.dataset.edge
      if (edgeKey) {
        handleEdgeChange(this.state, this.dispatch, edgeKey, target)
      }
    })
  }
}
