import Link from 'next/link'
import { Snowfall } from '@/components/festive'
import { buttonVariants } from '@/components/ui/button'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export function FinalCta() {
  return (
    <section className="container-fluid pt-20">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-center text-primary-foreground shadow-2xl sm:px-12 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,220,160,0.28),transparent_60%)]"
        />
        <Snowfall />
        <p className="font-serif text-xl italic text-[#f3dca0]">Cette année, offrez-leur un souvenir</p>
        <h2 className="mx-auto mt-3 max-w-4xl font-serif text-4xl text-balance sm:text-5xl xl:text-6xl">
          Que la plus belle table de Noël soit la vôtre
        </h2>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/buches"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'h-14 rounded-full bg-background px-8 text-base text-primary hover:bg-background/90',
            )}
          >
            Voir toutes les bûches
          </Link>
          <a
            href={whatsappLink('Bonjour, je souhaite commander une bûche de Noël.')}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'h-14 rounded-full border-background/60 bg-transparent px-8 text-base text-background hover:bg-white/10 hover:text-background',
            )}
          >
            Écrire sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
