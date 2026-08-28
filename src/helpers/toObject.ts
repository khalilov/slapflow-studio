export const toObject = (input: unknown): Record<string, unknown> => {
  if (input && typeof input === 'object' && !Array.isArray(input)) {
    return input as Record<string, unknown>
  }
  return {}
}
