import { type Action } from 'slapflow'
import { type EditorState } from '../../types'

export const selectEntrypoint: Action<EditorState> = ({ context, props }) => {
  context.selectedEntrypoint = props.entrypointName as string
  context.needsRender = true
}
