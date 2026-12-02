import type { Metadata } from 'next'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl space-y-6 px-4 py-24 text-center sm:px-6">
      <p className="font-serif text-6xl text-primary">404</p>
      <h1 className="font-serif text-3xl">Cette page n’existe pas</h1>
      <p className="text-muted-foreground">
        Le lien est peut-être incorrect ou la page a été déplacée. Découvrez nos bûches de Noël.
      </p>
      <Link href="/buches" className={buttonVariants({ size: 'lg' })}>
        Voir les bûches
      </Link>
    </section>
  )
}
