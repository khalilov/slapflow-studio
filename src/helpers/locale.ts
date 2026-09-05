import LOCALES from '~/locales.json'
import { pick } from 'objwalk'

export const locale = (path: string) => {
  const text = pick(LOCALES, path)

  return text || 'Unknown locale'
}
