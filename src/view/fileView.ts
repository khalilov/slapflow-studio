import { create, type App } from 'loomel'
import { cssStyle } from '../helpers/cssStyle'
import { type EditorCmd, type Project } from '../types'

const clickCommands: Record<string, Extract<EditorCmd, { type: 'cmd' }>['name']> = {
  new: 'newProject',
  export: 'exportConfig',
}

export class FileView {
  private root: App<HTMLDivElement>
  private dispatch: (event: EditorCmd) => void

  constructor(dispatch: (event: EditorCmd) => void) {
    this.dispatch = dispatch
    this.root = create('div', { props: { className: 'view file-view' } })
    document.body.append(this.root.node)
    this.bind()
  }

  render(): void {
    this.root.replace(
      create('div', {
        props: { className: 'row' },
        children: [
          create('button', { props: { dataset: { act: 'new' }, textContent: 'New' } }),
          create('button', { props: { dataset: { act: 'open' }, textContent: 'Open…' } }),
          create('button', { props: { dataset: { act: 'export' }, textContent: 'Export' } }),
          create('button', { props: { dataset: { act: 'run' }, textContent: 'Run', disabled: true } }),
          create('input', {
            props: {
              id: 'file-input',
              type: 'file',
              accept: 'application/json,.json',
              style: cssStyle({ display: 'none' }),
            },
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
      if (el.dataset.act === 'open') {
        ;(this.root.query('#file-input') as HTMLInputElement | null)?.click()
        return
      }
      const cmd = clickCommands[el.dataset.act ?? '']
      if (cmd) {
        this.dispatch({ type: 'cmd', name: cmd } as Extract<EditorCmd, { type: 'cmd' }>)
      }
    })

    this.root.node.addEventListener('change', (event) => {
      const target = event.target as HTMLElement
      if (target.id !== 'file-input') {
        return
      }
      const file = (target as HTMLInputElement).files?.[0]
      if (file) {
        void file.text().then((text) => {
          try {
            this.dispatch({ type: 'cmd', name: 'openProject', project: JSON.parse(text) as Project })
          } catch (error) {
            console.error(error)
          }
        })
      }
      ;(target as HTMLInputElement).value = ''
    })
  }
}
