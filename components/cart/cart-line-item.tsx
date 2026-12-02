'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useId, useState, useTransition } from 'react'
import { setCartQuantityAction } from '@/app/actions/cart'
import { Button } from '@/components/ui/button'
import { MAX_LINE_QUANTITY } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import type { CartLine } from '@/lib/types'

const QUANTITY_OPTIONS = Array.from({ length: MAX_LINE_QUANTITY }, (_, index) => index + 1)

export function CartLineItem({ line }: { line: CartLine }) {
  const quantityId = useId()
  const [quantity, setQuantity] = useState(line.quantity)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const { product } = line

  function updateQuantity(nextQuantity: number) {
    const previousQuantity = quantity
    setQuantity(nextQuantity)
    setError(null)

    startTransition(async () => {
      const result = await setCartQuantityAction(line.productId, nextQuantity)
      if (!result.ok) {
        setQuantity(previousQuantity)
        setError(result.error)
      }
    })
  }

  return (
    <article className="flex gap-4 rounded-xl border border-border bg-card p-4 sm:gap-6 sm:p-5">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-28">
        <Image
          src={product.image_path}
          alt={product.image_alt}
          fill
          sizes="112px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div className="space-y-1">
          <h2 className="font-serif text-lg leading-snug">
            <Link href={`/buches/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h2>
          <p className="text-sm text-muted-foreground">
            {formatAr(product.price_ar)} l’unité
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor={quantityId} className="text-sm font-medium">
              Quantité
            </label>
            <select
              id={quantityId}
              value={quantity}
              disabled={isPending}
              onChange={(event) => updateQuantity(Number(event.target.value))}
              className="h-9 rounded-md border border-input bg-card px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {QUANTITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Button
              variant="ghost"
              size="sm"
              disabled={isPending}
              onClick={() => updateQuantity(0)}
            >
              Retirer
            </Button>
          </div>
          <p className="font-semibold">{formatAr(product.price_ar * quantity)}</p>
        </div>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </article>
  )
}
