import Image from 'next/image'
import Link from 'next/link'
import { AddToCartButton } from '@/components/product/add-to-cart-button'
import { ShareButtons } from '@/components/product/share-buttons'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { SITE, whatsappLink } from '@/lib/site'
import type { Product } from '@/lib/types'

type ProductDetailsProps = {
  product: Product
  otherSizes: Product[]
  shareUrl: string
}

export function ProductDetails({ product, otherSizes, shareUrl }: ProductDetailsProps) {
  const orderMessage = whatsappLink(
    `Bonjour, je souhaite commander la ${product.name} (${formatAr(product.price_ar)}).`,
  )

  return (
    <div className="grid gap-10 md:grid-cols-2 md:items-start">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
        <Image
          src={product.image_path}
          alt={product.image_alt}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {product.flavor}
          </p>
          <h1 className="font-serif text-4xl leading-tight text-balance">{product.name}</h1>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        <dl className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-5">
          <div>
            <dt className="text-sm text-muted-foreground">Pour</dt>
            <dd className="font-medium">{product.servings} personnes</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Prix</dt>
            <dd className="font-serif text-2xl font-semibold text-evergreen">
              {formatAr(product.price_ar)}
            </dd>
          </div>
        </dl>

        <AddToCartButton productId={product.id} />

        <p className="text-sm text-muted-foreground">
          Livraison à partir de {formatAr(DELIVERY_FEE_AR)}, confirmée par WhatsApp selon votre
          zone.{' '}
          <a
            href={orderMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Commander sur WhatsApp
          </a>{' '}
          ou au {SITE.phoneDisplay}.
        </p>

        <ShareButtons title={product.name} url={shareUrl} />

        {otherSizes.length > 0 && (
          <section aria-labelledby="other-sizes-title" className="space-y-3 border-t border-border pt-6">
            <h2 id="other-sizes-title" className="font-serif text-xl">
              Même saveur, autre taille
            </h2>
            <ul className="flex flex-wrap gap-2">
              {otherSizes.map((size) => (
                <li key={size.id}>
                  <Link
                    href={`/buches/${size.slug}`}
                    className="inline-flex h-9 items-center rounded-full border border-border bg-card px-4 text-sm font-medium hover:bg-muted"
                  >
                    {size.servings} personnes · {formatAr(size.price_ar)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
