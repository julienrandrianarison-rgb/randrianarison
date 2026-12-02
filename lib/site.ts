function resolveSiteUrl() {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL
  if (explicitUrl) return explicitUrl.replace(/\/$/, '')

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return productionHost ? `https://${productionHost}` : 'http://localhost:3000'
}

export const SITE = {
  name: 'Randrianarison',
  url: resolveSiteUrl(),
  locale: 'fr_MG',
  phoneDisplay: '+261 32 42 563 94',
  phoneHref: 'tel:+261324256394',
  whatsappNumber: '261324256394',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}
