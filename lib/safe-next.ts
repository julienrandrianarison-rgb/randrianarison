const DEFAULT_AFTER_LOGIN = '/compte'

/** Accepts only same-site relative paths to prevent open redirects. */
export function safeNextPath(value: unknown, fallback = DEFAULT_AFTER_LOGIN) {
  if (typeof value !== 'string') return fallback
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) {
    return fallback
  }
  return value
}
