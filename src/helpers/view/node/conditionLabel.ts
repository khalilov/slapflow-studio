export const conditionLabel = (when: unknown): string => {
  const expression = Array.isArray(when) ? when : []
  const [operator, ...args] = expression

  if (operator === 'guard') {
    return typeof args[0] === 'string' ? args[0] : 'when'
  }
  if (operator === 'and' || operator === 'or') {
    return `${operator}·${args.length}`
  }
  return typeof operator === 'string' ? operator : 'when'
}
