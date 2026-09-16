import { svg, type App } from 'loomel'

export const createEdgeArrow = (color: string): App<SVGPathElement> =>
  svg('path', { props: { style: { fill: color, stroke: 'none' } } })
