import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { SITE, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Fêtes de fin d’année
        </p>
        <h1 className="font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">
          Une bûche de Noël faite à la main, pour votre table.
        </h1>
        <p className="max-w-lg text-lg text-muted-foreground">
          Onze saveurs, cinq tailles, de 4 à 12 personnes. Commandez en ligne ou par WhatsApp.
          Livraison à partir de {formatAr(DELIVERY_FEE_AR)}.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/buches" className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-6 text-base')}>
            Découvrir les bûches
          </Link>
          <a
            href={whatsappLink('Bonjour, je souhaite commander une bûche de Noël.')}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-6 text-base')}
          >
            Commander sur WhatsApp
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          Ou appelez le{' '}
          <a href={SITE.phoneHref} className="font-medium text-foreground underline underline-offset-4">
            {SITE.phoneDisplay}
          </a>
        </p>
      </div>

      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted md:aspect-square">
        <Image
          src="/images/hero-buche.png"
          alt="Bûche de Noël Randrianarison décorée de chocolat et de fruits frais"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
