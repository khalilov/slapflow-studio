import { create, type App } from 'loomel'
import { type EditorCmd, type EditorState } from '../types'

const clickCommands: Record<string, Extract<EditorCmd, { type: 'cmd' }>['name']> = {
  layout: 'autoLayout',
  add: 'addNode',
  undo: 'undo',
  redo: 'redo',
}

export class ActionsView {
  private root: App<HTMLDivElement>
  private state: EditorState
  private dispatch: (event: EditorCmd) => void

  constructor(state: EditorState, dispatch: (event: EditorCmd) => void) {
    this.state = state
    this.dispatch = dispatch
    this.root = create('div', { props: { className: 'view actions-view' } })
    document.body.append(this.root.node)
    this.bind()
  }

  render(): void {
    this.root.replace(
      create('div', {
        props: { className: 'row' },
        children: [
          create('button', { props: { dataset: { act: 'layout' }, textContent: 'Auto-layout' } }),
          create('button', { props: { dataset: { act: 'add' }, textContent: 'Add' } }),
          create('button', {
            props: { dataset: { act: 'undo' }, textContent: 'Undo', disabled: this.state.history.past.length === 0 },
          }),
          create('button', {
            props: { dataset: { act: 'redo' }, textContent: 'Redo', disabled: this.state.history.future.length === 0 },
          }),
        ],
      })
    )
  }

  private bind(): void {
    this.root.node.addEventListener('click', (event) => {
      const el = (event.target as HTMLElement).closest<HTMLElement>('[data-act]')
      if (!el) {
        return
      }
      const cmd = clickCommands[el.dataset.act ?? '']
      if (cmd) {
        this.dispatch({ type: 'cmd', name: cmd } as Extract<EditorCmd, { type: 'cmd' }>)
      }
    })
  }
}
