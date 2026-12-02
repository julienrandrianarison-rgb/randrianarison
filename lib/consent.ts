export type Consent = 'accepted' | 'refused' | null

const CONSENT_COOKIE = 'rn_consent'
const CONSENT_EVENT = 'rn-consent-change'
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

export function readConsent(): Consent {
  const match = document.cookie.match(/(?:^|; )rn_consent=(accepted|refused)/)
  return match ? (match[1] as Consent) : null
}

export function writeConsent(value: Exclude<Consent, null>) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${ONE_YEAR_SECONDS}; Path=/; SameSite=Lax${secure}`
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange)
  return () => window.removeEventListener(CONSENT_EVENT, onChange)
}
