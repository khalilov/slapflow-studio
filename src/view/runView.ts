import { create, type App } from 'loomel'
import { type TraceEntry } from 'slapflow'
import { type EditorState } from '../types'

const traceLine = (entry: TraceEntry): string => {
  const indent = '  '.repeat(entry.depth)
  const reason = entry.reason ? ` (${entry.reason})` : ''
  return `${indent}#${entry.step} ${entry.strategy} [${entry.fn}] ${entry.status} ${entry.durationMs}ms${reason}`
}

export class RunView {
  private root: App<HTMLDivElement>
  private state: EditorState

  constructor(state: EditorState) {
    this.state = state
    this.root = create('div', { props: { className: 'view run-view' } })
    document.body.append(this.root.node)
  }

  render(): void {
    const trace = this.state.runOutcome?.result?.trace
    this.root.replace(
      create('div', {
        props: { className: 'section' },
        children: [
          create('h2', { props: { textContent: 'Trace' } }),
          ...(trace && trace.length > 0
            ? [create('pre', { props: { id: 'trace', textContent: trace.map(traceLine).join('\n') } })]
            : [create('div', { props: { textContent: 'no run yet' } })]),
        ],
      })
    )
  }
}
