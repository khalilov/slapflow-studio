import { type Action } from 'slapflow'
import { type Context } from '~/types'

export const notify: Action<Context> = ({ input, props }) => {
  const { name } = input as { name?: string }
  const { reason } = props

  console.error(`[slapflow] команда "${name ?? 'unknown'}": ${String(reason ?? 'не выполнена')}`)
}
