export const isDimmed = (highlight: Set<string> | undefined, ...ids: string[]): boolean =>
  highlight !== undefined && !ids.every((id) => highlight.has(id))
