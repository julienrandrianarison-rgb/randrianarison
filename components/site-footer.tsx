import Link from 'next/link'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { SITE, whatsappLink } from '@/lib/site'

const footerLinkClass = 'underline-offset-4 hover:underline'

export function SiteFooter() {
  const year = new Date().getFullYear()
  const orderMessage = whatsappLink('Bonjour, je souhaite commander une bûche de Noël.')

  return (
    <footer className="mt-24 bg-evergreen text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <p className="font-serif text-2xl font-semibold">Randrianarison</p>
          <p className="max-w-xs text-sm text-background/80">
            Bûches de Noël artisanales, préparées à la commande. Livraison dès{' '}
            {formatAr(DELIVERY_FEE_AR)}.
          </p>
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
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-background/70 sm:px-6">
          © {year} Randrianarison. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
