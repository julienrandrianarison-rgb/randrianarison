'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useId, useState, useTransition } from 'react'
import { addToCartAction } from '@/app/actions/cart'
import { Button } from '@/components/ui/button'
import { MAX_LINE_QUANTITY } from '@/lib/cart-rules'

type StatusMessage = { tone: 'success' | 'error'; text: string }

const QUANTITY_OPTIONS = Array.from({ length: MAX_LINE_QUANTITY }, (_, index) => index + 1)

export function AddToCartButton({ productId }: { productId: string }) {
  const quantityId = useId()
  const pathname = usePathname()
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState<StatusMessage | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleAddToCart() {
    startTransition(async () => {
      const result = await addToCartAction(productId, quantity)

      if (result.ok) {
        setStatus({ tone: 'success', text: 'Ajouté au panier.' })
        return
      }
      if (result.requiresLogin) {
        router.push(`/auth/login?next=${encodeURIComponent(pathname)}`)
        return
      }
      setStatus({ tone: 'error', text: result.error })
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={quantityId} className="text-sm font-medium">
            Quantité
          </label>
          <select
            id={quantityId}
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
            className="h-11 rounded-md border border-input bg-card px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {QUANTITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <Button
          size="lg"
          className="h-11 flex-1 px-6 text-base"
          onClick={handleAddToCart}
          disabled={isPending}
        >
          {isPending ? 'Ajout en cours…' : 'Ajouter au panier'}
        </Button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={
          status?.tone === 'error' ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'
        }
      >
        {status?.text}
      </p>
    </div>
  )
}
