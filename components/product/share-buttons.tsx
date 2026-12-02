'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type ShareButtonsProps = {
  title: string
  url: string
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const shareText = encodeURIComponent(`${title} ${url}`)
  const encodedUrl = encodeURIComponent(url)

  async function copyLink() {
    if (!navigator.clipboard) return
    await navigator.clipboard.writeText(url)
    setCopied(true)
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Partager</p>
      <ul className="flex flex-wrap items-center gap-2">
        <li>
          <a
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-full border border-border bg-card px-4 text-sm font-medium hover:bg-muted"
          >
            WhatsApp
          </a>
        </li>
        <li>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-full border border-border bg-card px-4 text-sm font-medium hover:bg-muted"
          >
            Facebook
          </a>
        </li>
        <li>
          <Button variant="outline" size="lg" className="rounded-full" onClick={copyLink}>
            {copied ? 'Lien copié' : 'Copier le lien'}
          </Button>
        </li>
      </ul>
    </div>
  )
}
