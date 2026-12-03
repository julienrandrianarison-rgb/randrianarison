import Image from 'next/image'
import Link from 'next/link'
import { ChefHat, Gift, Truck } from 'lucide-react'
import { Garland, Snowfall } from '@/components/festive'
import { buttonVariants } from '@/components/ui/button'
import { christmasCountdownLabel, daysUntilChristmas } from '@/lib/christmas'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { SITE, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const { days, year } = daysUntilChristmas()

  return (
    <section className="relative isolate overflow-hidden bg-[#0f2a1e] text-background">
      {/* ciel de fête : halo doré + dégradé forêt */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(201,163,91,0.28),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(143,29,44,0.35),transparent_50%),linear-gradient(160deg,#0b2217_0%,#173528_60%,#10291d_100%)]"
      />
      <Snowfall />
      <Garland count={52} className="container-fluid absolute inset-x-0 top-0" />

      <div className="container-fluid grid min-h-[min(86vh,820px)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="space-y-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold-soft/50 bg-white/5 px-4 py-1.5 text-sm font-medium text-gold-soft backdrop-blur">
            <span aria-hidden="true">✦</span>
            {days <= 60 ? christmasCountdownLabel(days) : `Noël ${year} approche`}
          </p>

          <h1 className="font-serif text-5xl leading-[1.05] text-balance sm:text-6xl xl:text-7xl 2xl:text-8xl">
            Et si Noël avait le goût de{' '}
            <em className="text-gold-gradient not-italic">vos plus beaux souvenirs</em> ?
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-background/85 xl:text-xl">
            Les bougies s’allument, la maison sent la vanille et le chocolat, les enfants guettent
            la porte… Chez Randrianarison, chaque bûche est façonnée à la main pour devenir le
            moment que toute la famille attend, celui où les rires fusent et où personne ne veut
            que la soirée s’arrête.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/buches"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-14 rounded-full px-8 text-base shadow-lg shadow-black/30',
              )}
            >
              Choisir ma bûche de Noël
            </Link>
            <a
              href={whatsappLink('Bonjour, je souhaite commander une bûche de Noël.')}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'h-14 rounded-full border-gold-soft/60 bg-transparent px-8 text-base text-background hover:bg-white/10 hover:text-background',
              )}
            >
              Commander sur WhatsApp
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-background/85">
            <li className="flex items-center gap-2">
              <ChefHat className="size-5 text-gold-soft" aria-hidden="true" /> Faite main, à la commande
            </li>
            <li className="flex items-center gap-2">
              <Gift className="size-5 text-gold-soft" aria-hidden="true" /> 11 saveurs · 5 tailles
            </li>
            <li className="flex items-center gap-2">
              <Truck className="size-5 text-gold-soft" aria-hidden="true" /> Livraison dès{' '}
              {formatAr(DELIVERY_FEE_AR)}
            </li>
          </ul>

          <p className="text-sm text-background/70">
            Une question ? Appelez le{' '}
            <a href={SITE.phoneHref} className="font-semibold text-gold-soft underline underline-offset-4">
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[999px] bg-gold-soft/15 blur-3xl"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-2 border-gold-soft/70 shadow-2xl shadow-black/50 ring-8 ring-white/5">
            <Image
              src="/images/hero-buche.png"
              alt="Bûche de Noël Randrianarison décorée de chocolat et de fruits frais"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="float-soft absolute -bottom-5 left-2 rounded-2xl border border-gold-soft/60 bg-background px-5 py-3 text-foreground shadow-xl sm:-left-6">
            <p className="font-serif text-lg font-semibold text-primary">Faite avec amour</p>
            <p className="text-xs text-muted-foreground">pour toutes les tablées</p>
          </div>
        </div>
      </div>
    </section>
  )
}
