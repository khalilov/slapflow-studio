export type FocusState = {
  selector: string
  start: number
  end: number
}

export const captureFocus = (container: HTMLElement): FocusState | null => {
  const active = document.activeElement
  if (!(active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement)) {
    return null
  }
  if (!container.contains(active)) {
    return null
  }
  const key = active.dataset.node
    ? `[data-node="${active.dataset.node}"]`
    : active.dataset.edge
      ? `[data-edge="${active.dataset.edge}"]`
      : active.id
        ? `#${active.id}`
        : null
  if (!key) {
    return null
  }
  return { selector: key, start: active.selectionStart ?? 0, end: active.selectionEnd ?? 0 }
}

export const restoreFocus = (container: HTMLElement, focus: FocusState | null): void => {
  if (focus) {
    const el = container.querySelector<HTMLInputElement>(focus.selector)

    if (el) {
      el.focus()
      if ('selectionStart' in el) {
        el.setSelectionRange(focus.start, focus.end)
      }
    }
  }
}
