import { svg, type App } from 'loomel'

export type EdgePathOptions = {
  stroke: string
  strokeWidth: number
  dataEdge?: string
  pointerEvents?: string
}

export const createEdgePath = ({
  stroke,
  strokeWidth,
  dataEdge,
  pointerEvents,
}: EdgePathOptions): App<SVGPathElement> =>
  svg('path', {
    props: {
      style: {
        stroke,
        strokeWidth: String(strokeWidth),
        fill: 'none',
        ...(pointerEvents ? { pointerEvents } : {}),
      },
      ...(dataEdge ? { 'data-edge-id': dataEdge } : {}),
    },
  })
