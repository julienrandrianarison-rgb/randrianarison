import Link from 'next/link'
import { Garland } from '@/components/festive'
import { Logo } from '@/components/logo'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { SITE, whatsappLink } from '@/lib/site'

const footerLinkClass = 'underline-offset-4 hover:underline'

export function SiteFooter() {
  const year = new Date().getFullYear()
  const orderMessage = whatsappLink('Bonjour, je souhaite commander une bûche de Noël.')

  return (
    <footer className="mt-24 bg-evergreen text-background">
      <Garland count={44} className="container-fluid" />
      <div className="container-fluid grid gap-10 py-14 md:grid-cols-3">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-sm text-sm text-background/80">
            Bûches de Noël artisanales, préparées à la commande pour que chaque table
            s’illumine. Livraison dès {formatAr(DELIVERY_FEE_AR)}.
          </p>
          <p className="font-serif text-lg italic text-gold-soft">Joyeuses fêtes à tous ✦</p>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-semibold">Contact</p>
          <ul className="space-y-2 text-background/85">
            <li>
              <a href={SITE.phoneHref} className={footerLinkClass}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={orderMessage}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLinkClass}
              >
                Commander sur WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-semibold">Informations</p>
          <ul className="space-y-2 text-background/85">
            <li>
              <Link href="/buches" className={footerLinkClass}>
                Nos bûches
              </Link>
            </li>
            <li>
              <Link href="/conditions-generales" className={footerLinkClass}>
                Conditions générales de vente
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className={footerLinkClass}>
                Politique de confidentialité
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/15">
        <p className="container-fluid py-5 text-xs text-background/70">
          © {year} Randrianarison. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
