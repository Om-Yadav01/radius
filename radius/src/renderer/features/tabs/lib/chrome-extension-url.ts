import { mayHaveUrlScheme } from '../../../../shared/radius-core-surfaces/urls.ts'

export function extensionIdFromChromeExtensionUrl(url: string | undefined): string | null {
  if (!url || !mayHaveUrlScheme(url, 'chrome-extension')) return null
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'chrome-extension:' && parsed.hostname
      ? parsed.hostname
      : null
  } catch {
    return null
  }
}
