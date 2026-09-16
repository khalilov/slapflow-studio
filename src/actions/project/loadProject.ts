import { merge, set } from 'objwalk'
import { type Action } from 'slapflow'
import { parseGraph } from '~/helpers/graph/parseGraph'
import { type Project } from '~/shared/types'
import { type Context } from '~/types'

export const loadProject: Action<Context> = async ({ context, props }) => {
  const refresh = props.refresh === true
  const response = await fetch(refresh ? '/api/refresh' : '/api/project', { method: refresh ? 'POST' : 'GET' })

  if (response.ok) {
    const project = (await response.json()) as Project

    merge(context, { selected: undefined, selectedNodeId: undefined })
    set(context, 'project', project)
    set(context, 'config', project.config)
    set(context, 'model', parseGraph(project.config, {}))
  } else {
    throw new Error(`Не удалось загрузить проект: ${response.status}`)
  }
}
