export type Point = { x: number; y: number }

export const roundedPath = (points: Point[], radius: number): string => {
  if (points.length < 2) {
    return ''
  }
  const parts = [`M ${points[0].x} ${points[0].y}`]

  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i - 1]
    const b = points[i]
    const c = points[i + 1]
    const inX = b.x - a.x
    const inY = b.y - a.y
    const outX = c.x - b.x
    const outY = c.y - b.y
    const inLen = Math.hypot(inX, inY)
    const outLen = Math.hypot(outX, outY)
    if (inLen === 0 || outLen === 0) {
      parts.push(`L ${b.x} ${b.y}`)
      continue
    }
    const r = Math.min(radius, inLen / 2, outLen / 2)
    const ux = inX / inLen
    const uy = inY / inLen
    const vx = outX / outLen
    const vy = outY / outLen
    const sweep = ux * vy - uy * vx > 0 ? 1 : 0
    parts.push(`L ${b.x - ux * r} ${b.y - uy * r}`)
    parts.push(`A ${r} ${r} 0 0 ${sweep} ${b.x + vx * r} ${b.y + vy * r}`)
  }

  const last = points[points.length - 1]
  parts.push(`L ${last.x} ${last.y}`)
  return parts.join(' ')
}
