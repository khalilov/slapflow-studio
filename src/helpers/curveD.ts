export const curveD = (start: { x: number; y: number }, end: { x: number; y: number }): string => {
  const dx = Math.max(40, Math.abs(end.x - start.x) / 2)
  return `M ${start.x} ${start.y} C ${start.x + dx} ${start.y}, ${end.x - dx} ${end.y}, ${end.x} ${end.y}`
}
