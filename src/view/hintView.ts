import { create, type App } from 'loomel'

export class HintView {
  private root: App<HTMLDivElement>

  constructor() {
    this.root = create('div', {
      props: {
        className: 'hint-view',
        textContent:
          'drag: pan · wheel: zoom · drag node: move · drag port: link · click edge/node: select · ⌘Z / ⇧⌘Z: undo/redo',
      },
    })
    document.body.append(this.root.node)
  }
}
