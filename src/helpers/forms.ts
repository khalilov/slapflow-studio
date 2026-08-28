import { create, type App } from 'loomel'
import { type EdgeKind, type GraphEdge, type GraphNode } from '../types'

const jsonString = (value: unknown): string => JSON.stringify(value, null, 2) ?? ''

const selectOptions = (value: string | undefined): App<HTMLOptionElement>[] =>
  (['sequence', 'selector', 'parallel'] as const).map((mode) =>
    create('option', { props: { value: mode, selected: mode === value, textContent: mode } })
  )

const field = (label: string, control: App<HTMLElement>): App<HTMLDivElement> =>
  create('div', {
    props: { className: 'field' },
    children: [create('label', { props: { textContent: label } }), control],
  })

export const renderNodeForm = (node: GraphNode): App<HTMLDivElement> => {
  const strategy = node.strategy
  const entrypointName = node.entrypointNames[0] ?? ''
  return create('div', {
    children: [
      field('Strategy id', create('input', { props: { type: 'text', dataset: { node: 'id' }, value: node.id } })),
      field('fn', create('input', { props: { type: 'text', dataset: { node: 'fn' }, value: strategy.fn ?? '' } })),
      field(
        'mode',
        create('select', {
          props: { dataset: { node: 'mode' } },
          children: [
            create('option', { props: { value: '', textContent: '—', selected: strategy.mode === undefined } }),
            ...selectOptions(strategy.mode),
          ],
        })
      ),
      field(
        'description',
        create('input', {
          props: { type: 'text', dataset: { node: 'description' }, value: strategy.description ?? '' },
        })
      ),
      create('div', {
        props: { className: 'field' },
        children: [
          create('label', {
            children: [
              create('input', {
                props: { type: 'checkbox', dataset: { node: 'terminal' }, checked: strategy.terminal === true },
              }),
              ' terminal',
            ],
          }),
        ],
      }),
      field(
        'when (condition expression, JSON)',
        create('textarea', {
          props: {
            dataset: { node: 'when' },
            rows: 3,
            value: strategy.when !== undefined ? jsonString(strategy.when) : '',
          },
        })
      ),
      field(
        'props (JSON)',
        create('textarea', {
          props: {
            dataset: { node: 'props' },
            rows: 3,
            value: strategy.props !== undefined ? jsonString(strategy.props) : '',
          },
        })
      ),
      field(
        'entrypoint name (add or remove)',
        create('div', {
          props: { className: 'row' },
          children: [
            create('input', { props: { id: 'entrypoint-name', placeholder: 'name', value: entrypointName } }),
            create('button', {
              props: {
                dataset: { act: 'entrypoint' },
                textContent: node.entrypointNames.length > 0 ? 'Remove' : 'Add',
              },
            }),
          ],
        })
      ),
      create('button', {
        props: { dataset: { act: 'remove' }, className: 'primary danger', textContent: 'Delete strategy' },
      }),
    ],
  })
}

export const renderEdgeForm = (edge: GraphEdge): App<HTMLDivElement> => {
  const kindLabel: Record<EdgeKind, string> = { then: 'then', catch: 'catch' }
  return create('div', {
    children: [
      field('edge', create('input', { props: { type: 'text', value: `${edge.from} → ${edge.to}`, disabled: true } })),
      field('kind', create('input', { props: { type: 'text', value: kindLabel[edge.kind], disabled: true } })),
      field(
        'when (condition expression, JSON)',
        create('textarea', {
          props: { dataset: { edge: 'when' }, rows: 3, value: edge.when !== undefined ? jsonString(edge.when) : '' },
        })
      ),
      field(
        'props (JSON)',
        create('textarea', {
          props: { dataset: { edge: 'props' }, rows: 3, value: edge.props !== undefined ? jsonString(edge.props) : '' },
        })
      ),
      create('button', {
        props: { dataset: { act: 'remove' }, className: 'primary danger', textContent: 'Delete edge' },
      }),
    ],
  })
}
