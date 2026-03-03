/**
 * Extracts a localized string from a JSON field stored as { "es": "...", "en": "..." }.
 * Falls back to Spanish, then English, then empty string.
 */
export function getLocalized(json: unknown, locale: string): string {
  if (typeof json === 'string') return json
  if (json && typeof json === 'object' && !Array.isArray(json)) {
    const obj = json as Record<string, string>
    return obj[locale] || obj['es'] || obj['en'] || ''
  }
  return ''
}
