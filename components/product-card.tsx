import Image from 'next/image'
import Link from 'next/link'
import { formatAr } from '@/lib/format'
import type { Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
      <Link href={`/buches/${product.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image_path}
            alt={product.image_alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {product.flavor}
          </p>
          <h3 className="font-serif text-xl leading-snug">{product.name}</h3>
          <div className="mt-auto flex items-end justify-between gap-3 pt-3">
            <span className="text-sm text-muted-foreground">{product.servings} personnes</span>
            <span className="font-semibold text-evergreen">{formatAr(product.price_ar)}</span>
          </div>
        </div>
      </Link>
    </article>
  )
}
