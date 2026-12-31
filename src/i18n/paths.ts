import type { Locale } from './messages';

/** Returns the address of the same page in each language. */
export function getLocalePaths(pathname: string): Record<Locale, string> {
  const path = pathname.replace(/^\/es(?=\/)/, ''); // the address without the language

  return { en: path, es: `/es${path}` };
}
