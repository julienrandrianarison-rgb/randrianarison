'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { Button } from '@/components/ui/button'
import { readConsent, subscribeConsent, writeConsent } from '@/lib/consent'

export function CookieBanner() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null)

  if (consent !== null) return null

  return (
    <section
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-xl border border-border bg-card p-5 shadow-lg sm:flex sm:items-center sm:gap-6"
    >
      <div className="space-y-1">
        <h2 id="cookie-banner-title" className="text-base font-semibold">
          Mesure d’audience
        </h2>
        <p className="text-sm text-muted-foreground">
          Nous utilisons des statistiques anonymes pour améliorer le site. Refuser n’a aucun effet
          sur vos commandes.{' '}
          <Link href="/confidentialite" className="underline underline-offset-4">
            En savoir plus
          </Link>
        </p>
      </div>
      <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
        <Button variant="outline" onClick={() => writeConsent('refused')}>
          Refuser
        </Button>
        <Button onClick={() => writeConsent('accepted')}>Accepter</Button>
      </div>
    </section>
  )
}
