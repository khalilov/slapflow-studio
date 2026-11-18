import { pick } from 'objwalk'

export const CLASSNAMES = {
  panel: {
    base: 'panel',
    head: 'panel-head',
    _file: 'panel--file',
    _actions: 'panel--actions',
    _run: 'panel--run',
    _selection: 'panel--selection',
  },
  row: 'row',
  section: 'section',
  muted: 'muted',
  hidden: 'hidden',
  button: 'button',
  checkbox: 'checkbox',
  close: 'close',
  field: {
    base: 'field',
    label: 'field-label',
    value: 'field-value',
  },
  badge: {
    base: 'badge',
    _mode: 'badge--mode',
  },
  transition: {
    list: 'transition-list',
    row: 'transition-row',
    condition: 'transition-condition',
  },
  code: 'code',
  playground: {
    base: 'graph-view',
    world: 'graph-view-world',
    edges: 'graph-view-edges',
    labels: 'graph-view-labels',
    nodes: 'graph-view-nodes',
    _panning: 'graph-view--panning',
  },
  node: {
    base: 'node',
    title: 'node-title',
    subtitle: 'node-subtitle',
    meta: 'node-meta',
    metaWhen: 'node-meta-when',
    metaMode: {
      base: 'node-meta-mode',
      _sequence: 'node-meta-mode--sequence',
      _selector: 'node-meta-mode--selector',
      _parallel: 'node-meta-mode--parallel',
    },
    metaProps: 'node-meta-props',
    _entrypoint: 'node--entrypoint',
    _entrypointTarget: 'node--entrypoint-target',
    _strategy: 'node--strategy',
    _selected: 'node--selected',
    _dragging: 'node--dragging',
    _dimmed: 'node--dimmed',
  },
  port: {
    base: 'port',
    _in: 'port--in',
    _then: 'port--then',
    _catch: 'port--catch',
    _single: 'port--single',
  },
  edge: {
    label: 'edge-label',
  },
} as const

export const cn = (paths: string[]): string =>
  paths
    .map((path) => pick(CLASSNAMES, path))
    .filter(Boolean)
    .join(' ')
