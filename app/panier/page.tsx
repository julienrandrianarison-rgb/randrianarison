import type { Metadata } from 'next'
import Link from 'next/link'
import { CartLineItem } from '@/components/cart/cart-line-item'
import { CartSummary } from '@/components/cart/cart-summary'
import { buttonVariants } from '@/components/ui/button'
import { getCartLines } from '@/lib/cart'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { whatsappLink } from '@/lib/site'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Mon panier',
  robots: { index: false, follow: false },
}

export default async function CartPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return (
      <section className="mx-auto max-w-2xl space-y-6 px-4 py-16 text-center sm:px-6">
        <h1 className="font-serif text-4xl">Votre panier</h1>
        <p className="text-muted-foreground">
          Connectez-vous ou créez un compte pour constituer votre panier et suivre vos commandes.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/auth/login?next=/panier" className={buttonVariants({ size: 'lg' })}>
            Me connecter
          </Link>
          <Link
            href="/auth/sign-up"
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            Créer un compte
          </Link>
        </div>
      </section>
    )
  }

  const lines = await getCartLines(user.id)

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-2xl space-y-6 px-4 py-16 text-center sm:px-6">
        <h1 className="font-serif text-4xl">Votre panier est vide</h1>
        <p className="text-muted-foreground">Découvrez nos onze saveurs de bûches de Noël.</p>
        <Link href="/buches" className={buttonVariants({ size: 'lg' })}>
          Voir les bûches
        </Link>
      </section>
    )
  }

  const itemCount = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotalAr = lines.reduce((total, line) => total + line.product.price_ar * line.quantity, 0)
  const whatsappOrder = whatsappLink(
    [
      'Bonjour, je souhaite commander :',
      ...lines.map((line) => `- ${line.quantity} × ${line.product.name}`),
      `Sous-total : ${formatAr(subtotalAr)} (livraison à partir de ${formatAr(DELIVERY_FEE_AR)}).`,
    ].join('\n'),
  )

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-2">
        <h1 className="font-serif text-4xl">Votre panier</h1>
        <p className="text-muted-foreground">
          {itemCount} bûche{itemCount > 1 ? 's' : ''} sélectionnée{itemCount > 1 ? 's' : ''}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {lines.map((line) => (
            <li key={line.productId}>
              <CartLineItem line={line} />
            </li>
          ))}
        </ul>

        <div className="space-y-4">
          <CartSummary
            subtotalAr={subtotalAr}
            deliveryFeeAr={DELIVERY_FEE_AR}
            itemCount={itemCount}
            canCheckout={lines.length > 0}
          />
          <p className="text-sm text-muted-foreground">
            Une question avant de commander ?{' '}
            <a
              href={whatsappOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Écrivez-nous sur WhatsApp
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
