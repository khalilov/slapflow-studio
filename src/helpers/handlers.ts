import { type ConditionExpression, type Mode } from 'slapflow'
import { type EditorCmd, type EditorState, type NodePatch } from '../types'

const parseJson = (text: string): { ok: true; value: unknown } | { ok: false } => {
  if (text.trim() === '') {
    return { ok: true, value: undefined }
  }
  try {
    return { ok: true, value: JSON.parse(text) }
  } catch {
    return { ok: false }
  }
}

export const handleNodeChange = (
  state: EditorState,
  dispatch: (event: EditorCmd) => void,
  key: string,
  target: HTMLElement
): void => {
  const id = state.selection?.type === 'node' ? state.selection.id : undefined

  if (id) {
    if (key === 'id') {
      const next = (target as HTMLInputElement).value.trim()

      if (next && next !== id) {
        dispatch({ type: 'cmd', name: 'renameNode', from: id, to: next })
      }
      return
    }
    const patch: NodePatch = {}

    if (key === 'fn') {
      patch.fn = (target as HTMLInputElement).value
    } else if (key === 'description') {
      patch.description = (target as HTMLInputElement).value
    } else if (key === 'terminal') {
      patch.terminal = (target as HTMLInputElement).checked
    } else if (key === 'mode') {
      const value = (target as HTMLSelectElement).value
      patch.mode = value === '' ? null : (value as Mode)
    } else if (key === 'when' || key === 'props') {
      const parsed = parseJson((target as HTMLTextAreaElement).value)

      if (!parsed.ok) {
        target.classList.add('error')
        return
      }
      if (key === 'when') {
        patch.when = parsed.value === undefined ? null : (parsed.value as ConditionExpression)
      } else {
        patch.props = parsed.value === undefined ? null : (parsed.value as Record<string, unknown>)
      }
    }
    dispatch({ type: 'cmd', name: 'updateNode', id, patch })
  }
}

export const handleEdgeChange = (
  state: EditorState,
  dispatch: (event: EditorCmd) => void,
  key: string,
  target: HTMLElement
): void => {
  const id = state.selection?.type === 'edge' ? state.selection.id : undefined

  if (id) {
    const parsed = parseJson((target as HTMLTextAreaElement).value)

    if (!parsed.ok) {
      target.classList.add('error')
      return
    }
    const patch: { when?: unknown; props?: unknown } = {}

    if (key === 'when') {
      patch.when = parsed.value === undefined ? undefined : parsed.value
    } else {
      patch.props = parsed.value === undefined ? undefined : parsed.value
    }
    dispatch({ type: 'cmd', name: 'updateEdge', id, patch })
  }
}
