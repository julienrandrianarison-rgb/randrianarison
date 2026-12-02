import Link from 'next/link'
import { Logo } from '@/components/logo'
import { SITE } from '@/lib/site'

type SiteHeaderProps = {
  isSignedIn: boolean
  cartCount: number
}

const navLinkClass =
  'rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground'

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
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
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
        </nav>

        <details className="group relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-border bg-card px-4 py-2 text-sm font-medium marker:hidden [&::-webkit-details-marker]:hidden">
            Menu
            {cartCount > 0 && <span className="ml-2 text-primary">({cartCount})</span>}
          </summary>
          <nav
            aria-label="Navigation mobile"
            className="absolute right-0 top-full z-50 mt-2 flex w-56 flex-col gap-1 rounded-lg border border-border bg-card p-2 shadow-lg"
          >
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
      <span className="sr-only">Site de {SITE.name}</span>
    </header>
  )
}
