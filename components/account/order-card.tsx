import { formatAr, formatDate } from '@/lib/format'
import type { Order, OrderStatus } from '@/lib/types'

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'En attente de confirmation',
  confirmed: 'Confirmée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
}

export function OrderCard({ order }: { order: Order }) {
  return (
    <article className="space-y-4 rounded-xl border border-border bg-card p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Commande du {formatDate(order.created_at)}</p>
          <p className="text-sm font-medium">{STATUS_LABELS[order.status]}</p>
        </div>
        <p className="font-serif text-lg font-semibold text-evergreen">{formatAr(order.total_ar)}</p>
      </header>
      <ul className="space-y-2 border-t border-border pt-4 text-sm">
        {order.order_items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4">
            <span>
              {item.quantity} × {item.product_name}
            </span>
            <span className="shrink-0 text-muted-foreground">{formatAr(item.line_total_ar)}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        Livraison : {formatAr(order.delivery_fee_ar)} (montant définitif confirmé par WhatsApp)
      </p>
    </article>
  )
}
