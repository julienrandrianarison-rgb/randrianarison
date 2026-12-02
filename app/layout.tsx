import type { Metadata, Viewport } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import { ConsentAnalytics } from '@/components/consent-analytics'
import { CookieBanner } from '@/components/cookie-banner'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getCartCount } from '@/lib/cart'
import { SITE } from '@/lib/site'
import { createClient } from '@/lib/supabase/server'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const TITLE = 'Randrianarison · Bûches de Noël artisanales à Madagascar'
const DESCRIPTION =
  'Bûches de Noël artisanales à Madagascar : 11 saveurs en 5 tailles, de 4 à 12 personnes. Commandez en ligne, livraison dès 3 000 Ar.'
const SOCIAL_IMAGE = {
  url: '/images/hero-buche.png',
  alt: 'Bûche de Noël Randrianarison décorée de chocolat et de fruits frais',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: '%s · Randrianarison',
  },
  description: DESCRIPTION,
  applicationName: 'Randrianarison',
  keywords: [
    'bûche de Noël',
    'bûche Madagascar',
    'pâtisserie Antananarivo',
    'commande bûche de Noël',
    'livraison bûche de Noël',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: 'Randrianarison',
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
  icons: {
    icon: '/icon.svg',
  },
  formatDetection: {
    telephone: false,
  },
}

export const viewport: Viewport = {
  themeColor: '#173528',
  colorScheme: 'light',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  const cartCount = user ? await getCartCount(user.id) : 0

  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
        >
          Aller au contenu
        </a>
        <SiteHeader isSignedIn={Boolean(user)} cartCount={cartCount} />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CookieBanner />
        <ConsentAnalytics />
      </body>
    </html>
  )
}
