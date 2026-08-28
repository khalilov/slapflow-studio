export const arrowD = (tip: { x: number; y: number }, angle: number): string => {
  const size = 8
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const rotate = (vx: number, vy: number): { x: number; y: number } => ({
    x: vx * cos - vy * sin,
    y: vx * sin + vy * cos,
  })
  const b1 = rotate(-size, -size / 2)
  const b2 = rotate(-size, size / 2)
  return `M ${tip.x} ${tip.y} L ${tip.x + b1.x} ${tip.y + b1.y} L ${tip.x + b2.x} ${tip.y + b2.y} Z`
}
