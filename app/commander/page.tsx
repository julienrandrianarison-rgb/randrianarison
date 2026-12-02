import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { CartSummary } from '@/components/cart/cart-summary'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import { getCartLines } from '@/lib/cart'
import { getProfile } from '@/lib/account'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Commander',
  robots: { index: false, follow: false },
}

export default async function CheckoutPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/commander')

  const [lines, profile] = await Promise.all([getCartLines(user.id), getProfile(user.id)])
  if (lines.length === 0) redirect('/panier')

  const itemCount = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotalAr = lines.reduce((total, line) => total + line.product.price_ar * line.quantity, 0)

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-2">
        <h1 className="font-serif text-4xl">Finaliser ma commande</h1>
        <p className="text-muted-foreground">
          Indiquez où et à qui livrer. Nous confirmons la livraison avec vous avant de la préparer.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <CheckoutForm
            defaultName={profile?.full_name ?? ''}
            defaultPhone={profile?.phone ?? ''}
          />
        </div>

        <CartSummary
          subtotalAr={subtotalAr}
          deliveryFeeAr={DELIVERY_FEE_AR}
          itemCount={itemCount}
          canCheckout
        />
      </div>
    </section>
  )
}
