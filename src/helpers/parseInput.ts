export const parseInput = (text: string): unknown => {
  if (text.trim() === '') {
    return {}
  }
  try {
    return JSON.parse(text)
  } catch {
    return {}
  }
}
