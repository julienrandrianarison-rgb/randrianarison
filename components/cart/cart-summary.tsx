import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { formatAr } from '@/lib/format'
import { cn } from '@/lib/utils'

type CartSummaryProps = {
  subtotalAr: number
  deliveryFeeAr: number
  itemCount: number
  canCheckout: boolean
}

export function CartSummary({ subtotalAr, deliveryFeeAr, itemCount, canCheckout }: CartSummaryProps) {
  return (
    <aside
      aria-labelledby="cart-summary-title"
      className="h-fit space-y-5 rounded-xl border border-border bg-card p-6"
    >
      <h2 id="cart-summary-title" className="font-serif text-xl">
        Récapitulatif
      </h2>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">
            Bûches ({itemCount})
          </dt>
          <dd className="font-medium">{formatAr(subtotalAr)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Livraison (à partir de)</dt>
          <dd className="font-medium">{formatAr(deliveryFeeAr)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border pt-3 text-base">
          <dt className="font-semibold">Total estimé</dt>
          <dd className="font-serif text-xl font-semibold text-evergreen">
            {formatAr(subtotalAr + deliveryFeeAr)}
          </dd>
        </div>
      </dl>
      {canCheckout ? (
        <Link
          href="/commander"
          className={cn(buttonVariants({ size: 'lg' }), 'h-11 w-full text-base')}
        >
          Passer la commande
        </Link>
      ) : (
        <p className="text-sm text-muted-foreground">
          Retirez les bûches indisponibles pour passer la commande.
        </p>
      )}
    </aside>
  )
}
