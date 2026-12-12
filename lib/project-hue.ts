/** Vary project accents within the site’s blue palette. */
export function projectHue(slug: string) {
  let hash = 0
  for (const char of slug) hash = (hash * 33 + char.charCodeAt(0)) % 360
  return 199 + hash % 21
}
