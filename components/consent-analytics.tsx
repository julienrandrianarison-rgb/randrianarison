'use client'

import { Analytics } from '@vercel/analytics/next'
import { useSyncExternalStore } from 'react'
import { readConsent, subscribeConsent } from '@/lib/consent'

export function ConsentAnalytics() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null)

  if (process.env.NODE_ENV !== 'production' || consent !== 'accepted') return null
  return <Analytics />
}
