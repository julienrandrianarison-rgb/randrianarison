import Link from 'next/link'
import { Logo } from '@/components/logo'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { SITE } from '@/lib/site'

type SiteHeaderProps = {
  isSignedIn: boolean
  cartCount: number
}

const navLinkClass =
  'rounded-full px-4 py-2 text-sm font-semibold text-foreground/85 transition-colors hover:bg-evergreen hover:text-background'

export function SiteHeader({ isSignedIn, cartCount }: SiteHeaderProps) {
  const account = isSignedIn
    ? { href: '/compte', label: 'Mon compte' }
    : { href: '/auth/login', label: 'Connexion' }

  const links = [
    { href: '/buches', label: 'Nos bûches' },
    { href: '/panier', label: 'Panier' },
    account,
  ]

  return (
    <header className="sticky top-0 z-40">
      <p className="bg-evergreen px-4 py-1.5 text-center text-xs font-medium tracking-wide text-background/90">
        <span className="text-gold-soft">✦</span> Bûches de Noël faites à la main · Livraison dès{' '}
        {formatAr(DELIVERY_FEE_AR)} <span className="text-gold-soft">✦</span>
      </p>
      <div className="border-b border-gold-soft/50 bg-background/95 backdrop-blur">
        <div className="container-fluid flex items-center justify-between gap-4 py-2.5">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
                {link.href === '/panier' && cartCount > 0 && (
                  <span
                    aria-label={`${cartCount} bûche${cartCount > 1 ? 's' : ''} dans le panier`}
                    className="ml-2 inline-flex min-w-6 justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground"
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            ))}
            <Link
              href="/buches"
              className="ml-3 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              Commander ma bûche
            </Link>
          </nav>

          <details className="group relative md:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
              Menu
              {cartCount > 0 && <span className="ml-2 text-primary">({cartCount})</span>}
            </summary>
            <nav
              aria-label="Navigation mobile"
              className="absolute right-0 top-full z-50 mt-2 flex w-60 flex-col gap-1 rounded-2xl border border-border bg-card p-2 shadow-xl"
            >
              {links.map((link) => (
                <Link key={link.href} href={link.href} className={navLinkClass}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
      <span className="sr-only">Site de {SITE.name}</span>
    </header>
  )
}
