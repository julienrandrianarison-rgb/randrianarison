import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductDetails } from '@/components/product/product-details'
import { getOtherSizesForFlavor, getProductBySlug } from '@/lib/catalog'
import { SITE } from '@/lib/site'

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) return { title: 'Bûche introuvable' }

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/buches/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      url: `/buches/${product.slug}`,
      images: [{ url: product.image_path, alt: product.image_alt }],
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const otherSizes = await getOtherSizesForFlavor(product.flavor_slug, product.id)
  const productUrl = `${SITE.url}/buches/${product.slug}`
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${SITE.url}${product.image_path}`,
    offers: {
      '@type': 'Offer',
      price: product.price_ar,
      priceCurrency: 'MGA',
      availability: 'https://schema.org/InStock',
      url: productUrl,
    },
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/buches" className="underline-offset-4 hover:underline">
              Nos bûches
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {product.name}
          </li>
        </ol>
      </nav>
      <ProductDetails product={product} otherSizes={otherSizes} shareUrl={productUrl} />
    </article>
  )
}
